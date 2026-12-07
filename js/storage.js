const prefix='lixiangji:v1:';
export function read(key,fallback){const raw=localStorage.getItem(prefix+key);if(raw===null)return structuredClone(fallback);try{return JSON.parse(raw);}catch{throw new Error('本地数据格式异常');}}
export function write(key,value){localStorage.setItem(prefix+key,JSON.stringify(value));return value;}
export function newId(prefix){return prefix+'-'+(globalThis.crypto?.randomUUID?.()??(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)));}