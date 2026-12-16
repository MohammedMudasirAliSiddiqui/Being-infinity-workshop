var users = [
    {
        'name': "John Doe",
        'gender': "Male",
        'image': "john.png"
    },
    {
        'name': "Jane Doe",
        'gender': "Female",
        'image': "jane.png"
    }
]
var currid=0;
function toggleUser(id){
    currid = 1-currid;
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");
    var userimage = document.getElementById("user-image");

    username.innerHTML = users[currid].name;
    usergender.innerHTML = users[currid].gender;
    userimage.src = users[currid].image;
}