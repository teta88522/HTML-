        let num1 = document.querySelector('#num1')
        let num2 = document.querySelector('#num2')
        let result = document.querySelector('#result')

        let btnAdd = document.querySelector('#add')
        let btnsub = document.querySelector('#sub')
        let btnmult = document.querySelector('#multy')
        let btndive = document.querySelector('#divid')

        btnAdd.onclick = addFunc
        btnsub.onclick = subFunc
        btnmult.onclick = mulFunc
        btndive.onclick = divFunc

        function addFunc(){
            result.value = Number(num1.value) + Number(num2.value)
            return result;
        }
        function subFunc(){
            result.value = Number(num1.value) - Number(num2.value)
            return result;
        }
        function mulFunc(){
            result.value = Number(num1.value) * Number(num2.value)
            return result;
        }
        function divFunc(){
            result.value = Number(num1.value) / Number(num2.value)
            return result;
        }

