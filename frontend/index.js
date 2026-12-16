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

function randomUser(){
    fetch("https://randomuser.me/api")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var username = document.getElementById("user-name");
            var usergender = document.getElementById("user-gender");
            var userimage = document.getElementById("user-image");
            
            username.innerHTML = data.results[0].name.first +" "+data.results[0].name.last;
            usergender.innerHTML = data.results[0].gender;
            userimage.src = data.results[0].picture.large;
        })
        .catch(function(err){
            console.log("Error occurerd :",err);
        })
}