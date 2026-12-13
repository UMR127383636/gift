import {read,write} from './storage.js';
// 编辑精选及预置清单，仅初始化一次，保留用户已有记录和后续修改。
const posts=[
  {
    "id": "EDITOR-P1",
    "authorId": "EDITOR",
    "author": "礼想集编辑",
    "name": "陶艺DIY手作体验",
    "reason": "周末一起做陶艺，适合想送朋友一次共同体验的人。可以一起挑选杯子或小碗的造型，完成后还能留下亲手制作的纪念品。提前确认烧制和取件时间。",
    "price": "100–300元",
    "imagePath": "assets/images/G049.webp",
    "imageData": "",
    "recipient": [
      "朋友",
      "同学",
      "恋人/伴侣"
    ],
    "occasion": [
      "生日",
      "节日",
      "约会"
    ],
    "tags": [
      "陶艺",
      "手作",
      "DIY",
      "线下体验"
    ],
    "attributes": [],
    "editorial": true,
    "createdAt": "2026-12-13T12:00:00+08:00",
    "likedBy": []
  },
  {
    "id": "EDITOR-P2",
    "authorId": "EDITOR",
    "author": "礼想集编辑",
    "name": "定制照片书（纪念相册）",
    "reason": "将旅行、毕业或日常合照整理成一本照片书，搭配简短寄语，适合生日或纪念日。制作前记得检查照片清晰度，并预留制作时间。",
    "price": "10–250元",
    "imagePath": "assets/images/G050.webp",
    "imageData": "",
    "recipient": [
      "朋友",
      "同学",
      "恋人/伴侣"
    ],
    "occasion": [
      "毕业",
      "生日",
      "纪念日"
    ],
    "tags": [
      "照片定制",
      "相册",
      "文创"
    ],
    "attributes": [
      "纪念"
    ],
    "editorial": true,
    "createdAt": "2026-12-13T12:00:00+08:00",
    "likedBy": []
  },
  {
    "id": "EDITOR-P3",
    "authorId": "EDITOR",
    "author": "礼想集编辑",
    "name": "香薰蜡烛",
    "reason": "香薰蜡烛适合喜欢布置房间的人，能为日常休息增添氛围，预算也比较容易控制。挑选前可以先了解对方喜欢的香型。",
    "price": "30–50元",
    "imagePath": "assets/images/G037.webp",
    "imageData": "",
    "recipient": [
      "恋人/伴侣",
      "朋友",
      "同学",
      "同事"
    ],
    "occasion": [
      "生日",
      "节日"
    ],
    "tags": [
      "香氛",
      "居家生活"
    ],
    "attributes": [],
    "editorial": true,
    "createdAt": "2026-12-13T12:00:00+08:00",
    "likedBy": []
  },
  {
    "id": "EDITOR-P4",
    "authorId": "EDITOR",
    "author": "礼想集编辑",
    "name": "不锈钢保温运动水杯",
    "reason": "保温运动水杯适合健身、跑步和通勤，日常使用频率较高。挑选时注意容量、密封性和清洗是否方便。",
    "price": "50–200元",
    "imagePath": "assets/images/G019.webp",
    "imageData": "",
    "recipient": [
      "朋友",
      "同学",
      "家人/亲戚"
    ],
    "occasion": [
      "生日",
      "开学",
      "节日"
    ],
    "tags": [
      "健身",
      "户外活动"
    ],
    "attributes": [
      "实用"
    ],
    "editorial": true,
    "createdAt": "2026-12-13T12:00:00+08:00",
    "likedBy": []
  }
];
const lists=[
  {
    "id": "START-L1",
    "recipient": "朋友",
    "name": "生日礼物",
    "giftIds": [
      "G050",
      "G049",
      "G029"
    ],
    "selectedIds": [
      "G050",
      "G049"
    ]
  },
  {
    "id": "START-L2",
    "recipient": "家人",
    "name": "日常关怀",
    "giftIds": [
      "G041",
      "G034"
    ],
    "selectedIds": []
  }
];
export function initStarterData(){
    if(read('starter-seeded-v1',false))return;
    const existingPosts=read('posts',[]),existingLists=read('lists',[]);
    write('posts',[...existingPosts,...posts.filter(p=>!existingPosts.some(x=>x.id===p.id))]);
    if(!existingLists.length)write('lists',lists);
    write('starter-seeded-v1',true);
}
