// document.net=document.net || {}

const popover={
    // 创建气泡按钮
    createPopover:function($ref,$pop){
        // Pass the button, the tooltip, and some options, and Popper 
        $ref.pop=Popper.createPopper($ref, $pop, {
            placement: 'auto',
            modifiers: [
                {
                    name: 'offset',
                    options: {
                        offset: [0, 8],
                    },
                },
            ],
        });
        // 添加开关动作
        $ref.pop.toggle=function(){
            $ref.pop.update();
            $ref.pop.state.elements.popper.classList.toggle('show');
        }
        $ref.popToggle=function(){
            $ref.classList.toggle('stateOn');
            $ref.pop && $ref.pop.toggle && $ref.pop.toggle();
        } 
        // $ref.pop.state.elements.popper
    },
    funCreatePopperByFormID:function(idForm){
        const $ref=document.querySelector(`#${idForm} .btnIcon`);
        const $pop=document.querySelector(`#${idForm} .input-group.popEdit`);
        document.popover.createPopover($ref,$pop);
    }
}

// collapse
const collapse={
    // // Button popover触发
    // document.eClickBnPopover=function(strTarget){
    //     const event=window.event;
    //     const $t=event.currentTarget;
    //     $t.classList.toggle('stateOn');
    //     $t.pop && $t.pop.toggle && $t.pop.toggle();
    //     // strTarget=$t.dataset.bsTarget;
    //     // $t.pop.update();
    //     // document.querySelector(strTarget).classList.toggle('show');
    // }

    // Button collapse触发
    eClickBnCollapse:function(strTarget){
        const event=window.event;
        event.currentTarget.classList.toggle('stateOn');
        // var bsCollapse = bootstrap.Collapse.getOrCreateInstance(event.currentTarget);
        const $target=document.querySelector(strTarget);
        // var bsCollapse = bootstrap.Collapse.getOrCreateInstance(event.currentTarget);
        // $target.classList.toggle('show');
    }
}

export { popover,collapse};