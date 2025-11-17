let height = Number(prompt('Nhập chiều cao (m): '));
let weigth = Number(prompt('Nhập cân nặng (kg): '));
let age = Number(prompt('Nhập số tuổi: '));

let BMI = weigth / (height * height);

if(age < 20){
    alert('Bạn chưa đủ tuổi để tính BMI theo chuẩn người lớn');
}
else {
    if(BMI < 18.5){
        alert('Bạn đang khá gầy');
    } 
    else if(BMI <= 24.5){
        alert('Bạn đang bình thường');
    }
    else if(BMI <= 25){
        alert('Bạn đang thừa cân');
    }
    else if(BMI <= 30){
        alert('Bạn đang tiền béo phì');
    }
    else if(BMI <= 35){
        alert('Bạn đang thừa cân cấp độ I');
    }
    else if(BMI <= 40){
        alert('Bạn đang thừa cân cấp độ II');
    }
    else {
        alert('Bạn đang thừa cân cấp độ III');
    }
}
