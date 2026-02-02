//input 상자 접근
let id = document.querySelector('#user-id');
let tel = document.querySelector('#tel');
let pw1 = document.querySelector('#user-pw1');
let pw2 = document.querySelector('#user-pw2');
let btn = document.querySelector('#buttons');
console.log()

//입력상자에 값이 바뀌는 이벤트 발생하면 이벤트 핸들러 연결
id.addEventListener('change',checkId);
pw1.addEventListener('change',checkpw)
pw2.addEventListener('change',checkpw2)


// id 길이 체크
function checkId(){
  let len = id.value.length
  if (len < 3 || len > 10){
    alert('다시')
    id.select();
  }
}

//비밀번호 길이 체크
function checkpw(){
  if (4 > pw1.value.length){
    alert('4자리 이상 입력하시오')
    pw1.value = ''
    pw1.focus()
    
  }
}


// 비밀번호가 맞는지 확인
function checkpw2(){
  if (pw1.value != pw2.value){
    alert('비밀번호가 다릅니다')
    pw2.value = ''
    pw2.focus()
  }
}