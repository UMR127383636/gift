// 仅在修改脚本或数据后运行。双击打开和在线部署都不要求安装构建工具。
import {build} from 'esbuild';
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const files=['gifts','taxonomy','gift-extra'];
const data=Object.fromEntries(files.map(name=>[
    name, JSON.parse(readFileSync(resolve(root,'data',name+'.json'),'utf8'))
]));
const bundle=await build({
    absWorkingDir: root, entryPoints:['js/app.js'], bundle:true, write:false,
    format:'iife', minifySyntax:true, platform:'browser', target:'es2020', charset:'utf8',
    define:{__GIFT_DATA__:JSON.stringify(data),'import.meta.url':'localScriptUrl'},
    banner:{js:'// 由 npm run build:offline 生成。请修改 js 源文件与 data 数据。\nconst localScriptUrl = document.currentScript.src;'},
    plugins:[{
        name:'strip-cache-keys',
        setup(builder){
            builder.onResolve({filter:/\.js\?v=/},args=>({
                path:resolve(args.resolveDir,args.path.split('?')[0])
            }));
        }
    }]
});
const output=resolve(root,'js/offline.js');
if(process.argv.includes('--check')){
    if(!readFileSync(output).equals(bundle.outputFiles[0].contents)){
        throw Error('离线脚本需要重新生成，请运行 npm run build:offline');
    }
}else writeFileSync(output,bundle.outputFiles[0].contents);
