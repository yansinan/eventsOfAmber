// const net=include() ("./net.js")
import {net, getFormParent,funGetFormData, funGetFormDataById } from './net.mjs';
import {popover,collapse} from './interactive.mjs';
import {editMeta} from './editMeta.mjs';
import {editLog} from './editLog.mjs';
document.popover=popover;
document.collapse=collapse;
document.editMeta=editMeta;
document.editLog=editLog;



// // 定时器实时更新时间
// setInterval(()=>{
//     let d=new Date();
//     let month=d.getMonth()
//     if (month < 10) {
//         month = `0${month}`;
//     }
//     let date=d.getDate();
//     if (date < 10) {
//         date = `0${date}`;
//     }
//     window.dateNewEvent.value=`${d.getFullYear()}-${month}-${date}`
//     let HH=d.getHours();
//     HH=HH<10?`0${HH}`:HH;
//     let mm=d.getMinutes();
//     mm=mm<10?`0${mm}`:mm;

//     window.timeNewEvent.value=`${HH}:${mm}`
// },1000)