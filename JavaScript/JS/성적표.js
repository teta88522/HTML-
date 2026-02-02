

      //함수 : 특정한 기능을 하는 명령어 집합
    //함수 정의 : 함수의 내용을 만들어 놓는 것 
    //함수 호출 : 함수 실행
    // * 스코프(유효범위) : 변수의 사용 범위 
    var a = 20;
    let script = 30;
    let result = 999;
    //함수 정의
    function sum(n){
      let result = 0
      for(let i = 1 ; i <= n; i++){
        result += i 
      }
    return result
    }
    //함수 실행 
    console.log(sum(5));
    console.log(result);
    
    // min에서 max 까지 합을 구하는 함수 정의
    // let min = 5;
    // let max = 10;
    // result = 0

    result = sum2(1,2);
    result = sum2(14,25);

    
    // 함수 호출 -> 결 과 를 출 력 해 !
    console.log(result)
    
    // 함수를 정의
    function sum2(a = 0, b = 0){
      let result = 0;
      for(let i = a ;  i <= b ; i ++){
        result += i
      }
      return result;
    }


    // console.log(plus(100,200)) 익명 함수는 선언되기 전에 사용 할 수 없음 

    // 익명함수 : 이름이 없는 함수 => 변수에 저장
    const plus = function(a, b){
      return `a + b = ${a+b}`
    }

    console.log(plus(100,200))

    // 즉시 실행 함수
    result = (function(a, b){
      return `${a} - ${b} = ${a - b}`
    })(300,100)

// 함수도 리턴값이 될 수 있다 
    result = (function(){
    return function(a,b){
    return`${a} - ${b} = ${a - b}`;}
    }
  )()

    console.log(result(50,50))

    //콜백함수: 함수의 매개변수의 값으로 전달되는 함수
    //실행순서가 있는 경우 사용
    //커피 주문 => 커피 완성
    //커피 완성 함수

    // 선언 함수
    // function done(coffee){
    //   console.log(`${coffee} 준비 완료`);
    // }

    //화살표 함수 (function : =>) 왜 쓰노 = 간략하게 표현하기 위해
    //익명함수만 화살표로 변경
    const done = (coffee) => {
      console.log(`${coffee}준비 완료`)
    }


    //익명 함수
    // const done = function(coffee){
    //   console.log(`${coffee}준비 완료`)
    // }

    //커피 주문 함수 
    function order(coffee, callback){
      console.log(`${coffee} 주문 접수`);
      setTimeout(function(){
        callback(coffee)               // = done(coffee)
      }, 2000)     // 1000당 1초
    }

    order('아메리카노', done);
    order('라떼', done);
    order('에스프레소', done);

    // 펼친 연산자 사용(...변수명)
    // 배열의 합



    let nums = [10,20,30,40,50,60,70];
    function sum3(x,y,...array){     // 10,20 .... 30~70
      let sum = x+y;
      for(let i = 0; i < array.length ; i++){
        sum += array[i]
      }
      //합을 구하기
      return sum
      //결과 리턴
    }
    console.log( `배열의 합 = ${sum3(...nums)}`)

    function outfunc(){
      function innerfunc(){
        a=b;
      }
      console.loa(a);

      a=3;
      b=4;
      innerfunc();
      console.log(a);
      var b = 2 ; console.log(b)
    }

    // 도전문제 3
    let layout = '<table><tr><th>이름</th><th>총점</th><th>평균</th><th>등급</th></tr>'

    function sungjuk(name,kor,eng,math){
      avg = 0;
      grade = ''
      score = kor+eng+math 


      avg = parseInt(score/3)   

      
      switch(parseInt(avg/10)){
        case 10 : grade = 'A'
        break
        case 9 : grade ='A'
        break
        case 8 : grade ='B'
        break
        default : grade = "C"
      }
      layout +=
`<tr><td>${name}</td>
      <td>${score}</td>
      <td>${avg}</td>
      <td>${grade}</td>
      </tr>`
      return layout
    }

    

    sungjuk('신재성',99,99,99)
    sungjuk('성재신',9,9,9)
    sungjuk('재성신',99,99,99)
    layout += '</table>'
    document.write(layout)

    