//function myfunc(){
//    alert(document.getElementById("language").value);
//}

var countQues=0;
var lang;
var score=0;

var questions18=[

    {
        question: "Điện tử tương tự là lĩnh vực nghiên cứu chủ yếu về",
        choices: ["A. các tín hiệu điện rời rạc theo thời gian","B. các tín hiệu điện biến đổi liên tục theo thời gian","C. các tín hiệu số chỉ có 0 và 1","D. các tín hiệu điện không đổi theo thời gian"],
        answer: 2
    
    },
    
    {
        question: "Đặc điểm nào sau đây không đúng với tín hiệu tương tự?",
        choices: ["A. Giá trị biến thiên liên tục theo thời gian","B. Biên độ thay đổi mượt","C. Chỉ nhận một số mức rời rạc","D. Dễ bị ảnh hưởng bởi nhiễu"],
        answer: 3
    
    },
    {
        question: "Tín hiệu nào sau đây là tín hiệu tương tự?",
        choices: ["A. Tín hiệu xung vuông trong máy tính","B. Điện áp 0 V và 5 V","C. Âm thanh tiếng nói trong không khí","D. Dữ liệu nhị phân"],
        answer: 3
    
    },
    {
        question: "Trong hệ thống điện tử tương tự, microphone có vai trò",
        choices: ["A. khuếch đại tín hiệu điện","B. lọc nhiễu tín hiệu","C. chuyển âm thanh thành tín hiệu điện tương tự","D. điều chế sóng cao tần"],
        answer: 3
    
    },
    {/*5*/
        question: "Khối xử lí tín hiệu tương tự không có nhiệm vụ nào sau đây?",
        choices: ["A. Nhận tín hiệu vào","B. Biến đổi tín hiệu theo yêu cầu","C. Tạo tín hiệu ra có đặc tính mong muốn","D. Biến tín hiệu tương tự thành tín hiệu số"],
        answer: 4
    
    },
    {
        question: "Khi tín hiệu tương tự đi qua mạch khuếch đại, đặc điểm nào của tín hiệu thay đổi?",
        choices: ["A. Tần số","B. Dạng sóng","C. Biên độ","D. Pha ban đầu"],
        answer: 3
    
    }, 
    {
        question: "Mạch lọc trong hệ thống điện tử tương tự có tác dụng chính là",
        choices: ["A. tăng biên độ tín hiệu","B. đảo pha tín hiệu","C. loại bỏ nhiễu, giữ lại phần tín hiệu mong muốn","D. biến đổi tín hiệu thành số"],
        answer: 3
    
    }, 
    {
        question: "Một hệ thống điện tử tương tự không bao gồm khối nào sau đây?",
        choices: ["A. Nguồn tín hiệu","B. Bộ chuyển đổi","C. Khối xử lí tín hiệu","D. Bộ nhớ số"],
        answer: 4
    
    }, 
    {
        question: "Trong hệ thống truyền âm thanh tương tự, bước cuối cùng là",
        choices: ["A. điều chế tín hiệu","B. khuếch đại tín hiệu","C. giải điều chế tín hiệu","D. loa biến tín hiệu điện thành âm thanh"],
        answer: 4
    
    }, 
    {/*10*/
        question: "Nhận định nào sau đây đúng về vai trò của điện tử tương tự hiện nay?",
        choices: ["A. Hoàn toàn bị thay thế bởi điện tử số","B. Chỉ dùng trong truyền hình analog","C. Không còn ứng dụng thực tế","D. Vẫn giữ vai trò quan trọng ở khâu thu nhận và tiền xử lí tín hiệu"],
        answer: 4
    
    }
                
];





//alert(questions.length);
document.getElementById("score").textContent="Score : "+0;
document.querySelector(".view-results").style.display="none";
document.querySelector(".quiz").style.display="none";
document.querySelector(".final-result").style.display="none";








document.querySelector(".choose-lang").addEventListener("click",function(){

    lang="questions"+document.getElementById("language").value;
    document.getElementById("ques-left").textContent="Question : "+(countQues+1)+"/"+window[lang].length;

//    alert(window[lang].length);
    //window["anything"] will convert "anything" string to object because window is also an object
    document.querySelector(".quiz").style.display="block";
    
    document.querySelector(".question").innerHTML="<h1>"+window[lang][countQues].question+"</h1>";
     for (i=0;i<=3;i++){                     
        document.getElementById("opt"+i).value=window[lang][countQues].choices[i];
        document.getElementById("lb"+i).innerHTML=window[lang][countQues].choices[i];
        
    };/*For loop Closed*/
    
//    window.location.href="#score";

});





document.querySelector(".submit-answer").addEventListener("click",function(){
//     alert(window[lang][countQues].choices[window[lang][countQues].answer-1]);
//     alert(document.querySelector('input[name="options"]:checked').value);

    if(document.querySelector('input[name="options"]:checked').value===window[lang][countQues].choices[window[lang][countQues].answer-1]){
           
        score+=10;
        document.getElementById("score").textContent="Score : "+score;
        document.getElementById("ques-view").innerHTML+="<div class='ques-circle correct'>"+(countQues+1)+"</div>";
           
    }else{
    
        score-=5;
        document.getElementById("score").textContent="Score : "+score;
        document.getElementById("ques-view").innerHTML+="<div class='ques-circle incorrect'>"+(countQues+1)+"</div>";
    };
    
    if (countQues<window[lang].length-1){
        countQues++;
    }else{
        document.querySelector(".submit-answer").style.display="none";
        document.querySelector(".view-results").style.display="unset";

    }
    
    document.getElementById("ques-left").textContent="Question : "+(countQues+1)+"/"+window[lang].length;
    document.querySelector(".question").innerHTML="<h1>"+window[lang][countQues].question+"</h1>";
    for (i=0;i<=3;i++){                     
        document.getElementById("opt"+i).value=window[lang][countQues].choices[i];
        document.getElementById("lb"+i).innerHTML=window[lang][countQues].choices[i];
        
    };/*For loop Closed*/

});

document.querySelector(".view-results").addEventListener("click",function(){
    
    document.querySelector(".final-result").style.display="block";
    
    document.querySelector(".solved-ques-no").innerHTML="Bạn đã trả lời "+(countQues+1)+" câu hỏi của bài "+document.getElementById("language").value;
    
    var correct= document.getElementById("ques-view").getElementsByClassName("correct").length;
    
    document.querySelector(".right-wrong").innerHTML=correct+" câu trả lời đúng và "+((countQues+1)-correct)+" câu trả lời sai";
    
    document.getElementById("display-final-score").innerHTML="Điểm số cuối cùng: "+score;
    
    if (correct/(countQues+1)>0.8){
        document.querySelector(".remark").innerHTML="Đánh giá: Orz.";
    }else if(correct/(countQues+1)>0.6){
        document.querySelector(".remark").innerHTML="Đánh giá: Thông minh hơn học sinh lớp 5.";
    
    }else if(correct/(countQues+1)>0.4){
        document.querySelector(".remark").innerHTML="Đánh giá: Thông minh như học sinh lớp 5.";
    }else{
        document.querySelector(".remark").innerHTML="Đánh giá: Tệ hại.";
    }
    
//    window.location.href="#display-final-score";

});

document.getElementById("restart").addEventListener("click",function(){
    location.reload();

});

document.getElementById("about").addEventListener("click",function(){
    alert("Quiz Website Project Created By Digvijay Singh");

});


/*Smooth Scroll*/


$(document).on('click', 'a[href^="#"]', function (event) {
    event.preventDefault();

    $('html, body').animate({
        scrollTop: $($.attr(this, 'href')).offset().top
    }, 1000);
});



/*Smooth Scroll End*/
