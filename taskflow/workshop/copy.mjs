import { cpSync, existsSync, mkdtempSync, mkdirSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
const exercise = process.argv[2];
if (!['16','20','21','23','25'].includes(exercise) || !existsSync('pom.xml')) {
  throw Error('Uruchom w taskflow: node workshop/copy.mjs 16|20|21|23|25');
}
const dir = mkdtempSync(join(tmpdir(), 'taskflow-' + exercise + '-'));
const project = join(dir, 'taskflow');
mkdirSync(project);
if (exercise === '23') {
  copyFileSync('workshop/request.md', join(project,'request.md'));
} else {
  for (const entry of ['src','pom.xml','package.json','package-lock.json','playwright.config.js','e2e','.gitignore']) {
    cpSync(entry, join(project,entry), {recursive:true});
  }
}
function git(...args) {
  execFileSync('git', args, {cwd:dir,stdio:'inherit'});
}
git('init','-q','-b','main');
git('config','user.name','TaskFlow Lab');
git('config','user.email','demo@example.test');
if (exercise === '20') {
  const {readFileSync,writeFileSync} = await import('node:fs');
  const file=join(project,'package.json');
  const setVersion = version => {
    const pkg=JSON.parse(readFileSync(file,'utf8'));
    pkg.devDependencies['@playwright/test']=version;
    writeFileSync(file, JSON.stringify(pkg,null,2)+'\n');
  };
  setVersion('1.60.0');
  // Plik blokady utworzymy po wyborze wersji.
  git('add','taskflow');
  git('commit','-qm','Wspólna baza do porównania manifestów');
  git('switch','-qc','update');
  setVersion('1.65.1');
  git('commit','-qam','Wersja zgodna z przeglądarką szkoleniową');
  git('switch','-q','main');
  setVersion('1.64.1');
  git('commit','-qam','Podnieś minimalną wersję do 1.64.1');
} else {
  git('add','taskflow');
  git('commit','-qm','TaskFlow przed próbą');
}
if (exercise==='16') git('apply','--directory=taskflow',join(process.cwd(),'workshop/review-sample.diff'));
if (exercise==='21') {
  mkdirSync(join(dir,'.github/workflows'),{recursive:true});
  copyFileSync('workshop/ci.yml',join(dir,'.github/workflows/taskflow.yml'));
}
if (exercise==='25') copyFileSync('workshop/RequestLog.java',join(project,'src/main/java/com/taskflow/task/RequestLog.java'));
console.log('cd "'+project+'"');
