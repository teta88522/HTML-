    //성적표 만들기
    //학생 hong, sung, lee 객체만들기
    //학생의 속성은 이름,국어,수학,영어
    //메소드 : 총점,평균 구하는 메소드 작성

    //학생 객체 생성자 함수
    function Student(name,kor,eng,math,art,rank){
      this.name = name,
      this.kor = kor,
      this.eng = eng,
      this.math = math,
      this.art = art,
      this.rank = rank

    }

    // 생성자 함수의 공통 공간에 생성
    // -> 모든 인스턴스가 사용하도록 함(메모리 공간 효율적 사용)
      Student.prototype.getsum = function(){
        return this.kor + this.eng + this.math +this.art;
      }
      Student.prototype.getavg = function(){
        return parseInt(this.getsum() / 4);
      }
      Student.prototype.grade = function(){
        grade = ''
        switch(parseInt(this.getavg()/10)){
          case 10 : grade = 'A'; 
          break;
          case 9 :  grade = 'B'; 
          break;
          default : grade = 'C';
        } return grade
      }
    
    let count = 1;
    //배열에 학생 객체 저장
    let students = [new Student('홍길동',12,34,56,50),
    new Student('성모아',99,99,99,99)
    ,new Student('리밍아',12,12,12,50)
    ,new Student('민수야',100,100,100,100)
    ,new Student('우마네',12,12,52,50)]
    console.log(students)
    console.log(students[0] instanceof Student);
    let person = {
      name : '아무개'
    }

    for(let i = 0 ; i < students.length ; i++){
      for(let j = 0 ; j < students.length ; j++){
        if(students[i].getsum() < students[j].getsum()){
          count ++
          console.log('카운트 입니다' + count)
        }

      } students[i].rank = count
        console.log(`${i}번째 숫자는 `+students[i].rank)
        count = 1
    }

    


    layout = '<table><caption>성적표</caption>'
    layout += `<tr><th>이름</th>
              <th>합계</th>
              <th>평균</th>
              <th>등급</th>
              <th>등수</th></tr>`

    for(let i = 0 ; i < students.length ; i++){
      layout += '<tr>'
      layout += (
        `<td>${students[i].name}</td>
        <td>${students[i].getsum()}</td>
        <td>${students[i].getavg()}</td>
        <td>${students[i].grade()}</td>
        <td>${students[i].rank}</td>`)
      layout += '</tr>'
    }
    

    // 문서에 표 작성

    layout += '</table>'
    document.write(layout)
    
    // 과목을 추가합니다 
    // 등급을 추가합니다
    // 학생 데이터 5명 추가
    // css작성 표 디자인을 하기 
    // css, js 외부 파일로 저장해서 -> 연결
    // 총점을 이용해서 석차 구하기
        // 석차를 구해서 : rank(key)값이 되도록 해서 추가
    