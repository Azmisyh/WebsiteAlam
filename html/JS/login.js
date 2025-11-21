function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('data/users.json')
    .then(res => res.json())
    .then(users => {
        const user = users.find(u => u.name === username && u.password === password);
        if(user){
            alert("Login berhasil!");
            window.location = "dashboard.html";
        } else {
            alert("Username atau password salah!");
        }
    });
}
