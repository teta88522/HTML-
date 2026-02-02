// 입력상자와 버튼에 접근
let book = document.querySelector('#book')
let button = document.querySelector('#add')
let booklist = document.querySelector('#bookList')
// 도서 목록 저장 배열 생성
let books = [];

// 추가 버튼에 클릭 이벤트 연결
button.addEventListener('click',bookadd)
book.addEventListener('keypress',enter)

function enter(event){
  if (event.key === 'Enter'){
  event.preventDefault()
  bookadd()
}
}

function bookadd(){
  let bdata = book.value
  if(bdata == ''){
    alert('책제목을 입력하세요')
  }
  else if(books.indexOf(bdata) != -1){
    alert('중복된 책 제목입니다 다른 제목을 입력하세요 ')
}
// 배열에 도서 목록 추가
  else{
  books.push(bdata)
}
book.value = ''
book.focus()

showFunc()
}

function showFunc(){
  let list = '<ul>';
  for(let idx in books){
    list += `
    <li>${books[idx]}
    <span class='del' id='${idx}'>삭제</span></li>`
  }
  list += '</ul>'
  booklist.innerHTML = list
  // console.log(list)

  // 삭제 대상 
  let delList = document.querySelectorAll('.del');
  // console.log(delList)
  for (let ele of delList){
    ele.addEventListener('click' , delFunc);
  }
}


// 문서에 도서 목록 삭제
function delFunc(){
  let delNum = this.getAttribute('id');
  books.splice(delNum,1);
  showFunc()
}


