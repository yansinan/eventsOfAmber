// document.net=document.net || {}

const net={
    get:async function(api){
        return new Promise((resolve,reject)=>{
            fetch(new Request(api)).then(response => {
                return response.text();
            }).then(res => {
                // 在这个then里面我们能拿到最终的数据
                let objData={}
                try{
                    objData=JSON.parse(res);
                }catch(e){
                    debugger;
                }     
                if(objData.status==200){
                    console.log("res::",objData);
                    resolve(objData);
                }else{
                    reject(objData);
                }
            }).catch(res=>{
                reject(res);
            })
        })
    },
    post:async function(api,data){
        return new Promise((resolve,reject)=>{
            fetch(new Request(api),{
                method: 'post',
                body: JSON.stringify(data),
                headers: {
                    'Content-Type': 'application/json'
                }
            }).then(response => {
                return response.text();
            }).then(res => {
                // 在这个then里面我们能拿到最终的数据
                let objData=""                
                try{
                    objData=JSON.parse(res);
                }catch(e){
                    debugger;
                }                
                if(objData.status==200){
                    console.log("[net.post]status==200,res==",objData);
                    // let domToAppend=document.createRange().createContextualFragment(objData.dom);
                    // 替换dom
                    // let $serachResult=window.$serachResult;
                    // $serachResult.replaceChildren(domToAppend)
                    // debugger;
                    resolve(objData);
                }else{
                    reject(objData);
                }
            }).catch(res=>{
                reject(res);
            })
        })
    },
}
// // 获取日期&时间
// document.funGetDateTime=function($container){
//     if(!$container || !$container.querySelector)debugger;
//     $container=$container || document;
//     let $date=$container.querySelector(".dateTimePicker input.date") // || window.dateNewEvent
//     let $time=$container.querySelector(".dateTimePicker input.time") // || window.timeNewEvent
//     if(!$date || !$time)debugger;
//     debugger;
//     let date=$date.value || false;
//     let time=$time.value || false;
//     return new Date(date+" "+time);
// }

// 通过表单获取
function funGetFormData($form){
    // const $form = document.getElementById(strNameForm);
    // const $form=document.getFormParent($target);
    // idForm= idForm || ($form && $form.id);
    // if(!idForm)debugger;
    var formData = new FormData($form)
    const objData={}
    for(var pair of formData.entries()) {
        console.log(pair[0]+ ', '+ pair[1]);
        objData[pair[0]]=pair[1];
    }
    // 添加日期时间信息
    // formData.append("date",document.funGetDateTime())
    // debugger;
    return objData;
}
function funGetFormDataById(strNameForm){
    const $form = document.getElementById(strNameForm);
    return document.funGetFormData($form);
}


// 查找控件的父级form
function getFormParent($t){
    let $parent=$t.parentNode;
    let $formParent=false;
    while($parent){
        if($parent.nodeName=="FORM"){
            // debugger
            $formParent=$parent;
            break; 
        }
        $parent=$parent.parentNode;
    }
    return $formParent;
}
export { net, funGetFormData, funGetFormDataById,getFormParent};