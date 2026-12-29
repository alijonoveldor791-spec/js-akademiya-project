import { execFileSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const port = 5173;
const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const rootKey = root.replaceAll('/', '\\').toLowerCase();

function cleanCommandLine(value = '') {
  return value
    .replace(/((?:--?|\/)(?:password|passwd|secret|token|api[-_]?key)\s*[= ]\s*)(?:"[^"]*"|'[^']*'|\S+)/gi, '$1[berkitildi]')
    .replace(/\b((?:PASSWORD|PASSWD|SECRET|TOKEN|API_KEY)=)[^\s&]+/gi, '$1[berkitildi]');
}

function parseJsonRows(output) {
  const trimmed = output.trim();
  if (!trimmed) return [];
  const value = JSON.parse(trimmed);
  return Array.isArray(value) ? value : [value];
}

function windowsListeners() {
  const script = String.raw`
$owners = @(Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique)
$rows = @(
  foreach ($ownerId in $owners) {
    $p = Get-CimInstance Win32_Process -Filter "ProcessId = $ownerId" -ErrorAction SilentlyContinue
    if ($p) {
      [pscustomobject]@{ pid=[int]$p.ProcessId; name=$p.Name; commandLine=$p.CommandLine; executablePath=$p.ExecutablePath }
    } else {
      $fallback = Get-Process -Id $ownerId -ErrorAction SilentlyContinue
      if ($fallback) { [pscustomobject]@{ pid=[int]$fallback.Id; name=($fallback.ProcessName + '.exe'); commandLine=$null; executablePath=$fallback.Path } }
      else { [pscustomobject]@{ pid=[int]$ownerId; name=$null; commandLine=$null; executablePath=$null } }
    }
  }
)
ConvertTo-Json -InputObject $rows -Compress -Depth 3
`;

  let rows = [];
  try {
    const output = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
      encoding: 'utf8',
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    rows = parseJsonRows(output);
  } catch {
  }
  if (rows.length) return rows;

  const netstat = execFileSync('netstat.exe', ['-ano', '-p', 'tcp'], {
    encoding: 'utf8',
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const pids = [...netstat.matchAll(/^\s*TCP\s+\S+:5173\s+\S+\s+LISTENING\s+(\d+)\s*$/gim)]
    .map(match => Number(match[1]));
  if (!pids.length) return [];

  const ownerList = pids.join(',');
  const fallbackScript = String.raw`
$rows = @(
  foreach ($ownerId in @(${ownerList})) {
    $p = Get-CimInstance Win32_Process -Filter "ProcessId = $ownerId" -ErrorAction SilentlyContinue
    if ($p) {
      [pscustomobject]@{ pid=[int]$p.ProcessId; name=$p.Name; commandLine=$p.CommandLine; executablePath=$p.ExecutablePath }
    } else {
      $fallback = Get-Process -Id $ownerId -ErrorAction SilentlyContinue
      if ($fallback) { [pscustomobject]@{ pid=[int]$fallback.Id; name=($fallback.ProcessName + '.exe'); commandLine=$null; executablePath=$fallback.Path } }
      else { [pscustomobject]@{ pid=[int]$ownerId; name=$null; commandLine=$null; executablePath=$null } }
    }
  }
)
ConvertTo-Json -InputObject $rows -Compress -Depth 3
`;
  const fallbackOutput = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', fallbackScript], {
    encoding: 'utf8',
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return parseJsonRows(fallbackOutput);
}

function belongsToThisProject(processInfo) {
  const commandLine = String(processInfo.commandLine || '').replaceAll('/', '\\').toLowerCase();
  const isVite = /(?:^|[\\/\s"'])vite(?:\.js|\.cmd)?(?:[\\/\s"']|$)/i.test(commandLine)
    || /node_modules\\vite\\bin\\vite\.js/i.test(commandLine);
  if (!isVite) return false;
  if (commandLine.includes(rootKey)) return true;

  // npm and cmd.exe may leave a relative Vite CLI path in the child command line.
  // In that case, verify two project-specific modules served by the listener.
  return false;
}

async function servesThisProject() {
  const probes = [
    ['/src/pages/AuthPage.js', 'Google Cloud’da shu manzil ruxsat etilgan bo‘lishi kerak.'],
    ['/src/data/magazinStages09to12.js', 'magazinStages09to12'],
  ];
  try {
    for (const [pathname, marker] of probes) {
      const response = await fetch(`http://127.0.0.1:${port}${pathname}`, { signal: AbortSignal.timeout(6000) });
      if (!response.ok || !(await response.text()).includes(marker)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

function printForeignProcess(processInfo) {
  const name = processInfo.name || 'nomi aniqlanmadi';
  const commandLine = cleanCommandLine(processInfo.commandLine || 'buyruq satri ruxsat sababli olinmadi');
  const executablePath = processInfo.executablePath || '';
  const executableFolder = executablePath ? path.win32.dirname(executablePath) : 'aniqlanmadi';
  const viteScript = String(processInfo.commandLine || '').match(/[A-Za-z]:\\[^\s"']+/g)?.find(value => value.toLowerCase().includes('node_modules\\vite\\'));
  const projectFolder = viteScript ? path.win32.resolve(viteScript, '..', '..', '..') : 'aniqlanmadi';
  console.error(`5173-port band. ${name} (PID ${processInfo.pid}) uni egallagan.`);
  console.error(`Buyruq satri: ${commandLine}`);
  console.error(`Vite loyiha papkasi (buyruqdan aniqlansa): ${projectFolder}`);
  console.error(`Jarayon fayli joylashgan papka: ${executableFolder}`);
  console.error('Bu loyiha ekanini tasdiqlab bo‘lmadi, shuning uchun jarayon to‘xtatilmadi. Uni o‘zingiz yoping yoki boshqa dastur tugashini kutib, npm run dev ni qayta bajaring.');
}

async function waitForPortRelease(timeoutMs = 2500) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const free = await new Promise(resolve => {
      const server = net.createServer();
      server.once('error', () => resolve(false));
      server.listen(port, '127.0.0.1', () => server.close(() => resolve(true)));
    });
    if (free) return true;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  return false;
}

const listeners = process.platform === 'win32' ? windowsListeners() : [];
if (listeners.length) {
  let viteListeners = listeners.filter(processInfo => belongsToThisProject(processInfo));

  if (!viteListeners.length && listeners.some(processInfo => /node|vite/i.test(`${processInfo.name} ${processInfo.commandLine}`)) && await servesThisProject()) {
    viteListeners = [...listeners];
  }

  const unresolved = listeners.filter(processInfo => !viteListeners.includes(processInfo));

  if (unresolved.length) {
    for (const processInfo of unresolved) printForeignProcess(processInfo);
    process.exitCode = 1;
  } else {
    for (const processInfo of viteListeners) {
      try {
        if (process.platform === 'win32') {
          execFileSync('taskkill.exe', ['/PID', String(processInfo.pid), '/T', '/F'], {
            encoding: 'utf8',
            windowsHide: true,
            stdio: ['ignore', 'pipe', 'pipe'],
          });
        } else {
          process.kill(Number(processInfo.pid));
        }
        console.log(`Shu loyihaning eski Vite serveri to‘xtatildi (PID ${processInfo.pid}).`);
      } catch (error) {
        console.error(`Shu loyihaning eski Vite serveri (PID ${processInfo.pid}) aniqlandi, lekin Windows uni to‘xtatishga ruxsat bermadi.`);
        console.error('U ishlayotgan VS Code terminalida Ctrl+C bosing, keyin npm run dev ni qayta bajaring.');
        process.exitCode = 1;
      }
    }
    if (process.exitCode !== 1 && !(await waitForPortRelease())) {
      console.error('Eski Vite serveridan keyin ham 5173-port bo‘shamadi. Boshqa jarayon portni egallagan bo‘lishi mumkin; hech qanday boshqa jarayon to‘xtatilmadi.');
      process.exitCode = 1;
    }
  }
}
