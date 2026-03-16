// .setItem : tạo key và value
localStorage.setItem("name","Như Quỳnh");
localStorage.setItem("age","18");

// .getItem : Lấy value của key
let nameByLocal=localStorage.getItem("name");
console.log(nameByLocal);

// .removeItem :xóa theo key
// localStorage.removeItem("name");

// .clear:Xóa hết dữ liệu
// localStorage.clear();

// cách lưu giá trị là mảng hoặc object lên localStorage
let todos = [
    {id:0, name: "chơi game", status:true},
    {id:1, name: "xem phim", status:false},

];
// Kiểu dữ liệu JSON 

// JSON.stringify : chuyển mảng hoặc objetc về dạng JSON
localStorage.setItem("list todo",JSON.stringify(todos));

// JSON.parse: chuyển JSON về kiểu dữ liệu mảng hoặc object
let data=JSON.parse(localStorage.getItem("listTodo"));
console.log(data);

