function showPage(id){
    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

function login(){
    const email = document.getElementById("email").value;

    if(email.trim() !== ""){
        showPage("bookingPage");
    } else {
        alert("Please enter email");
    }
}

function goPayment(){
    const service = document.querySelector('input[name="service"]:checked');

    if(service){
        showPage("paymentPage");
    } else {
        alert("Please select a service");
    }
}

async function submitBooking(){
    const file = document.getElementById("paymentScreenshot").files[0];

    if(!file){
        alert("Please upload screenshot");
        return;
    }

    const service = document.querySelector('input[name="service"]:checked');

    const formData = new FormData();
    formData.append("name", document.getElementById("name").value);
    formData.append("dob", document.getElementById("dob").value);
    formData.append("gender", document.getElementById("gender").value);
    formData.append("phone", document.getElementById("phone").value);
    formData.append("service", service.value);
    formData.append("screenshot", file);

    try{
        const response = await fetch("http://localhost:5000/book", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        alert(data.message);

        if(data.message.includes("confirmed")){
            showPage("adminPage");
            loadBookings();
        }

    }catch(error){
        alert("Server error: " + error.message);
        console.log(error);
    }
}

async function loadBookings(){
    try{
        const response = await fetch("http://localhost:5000/bookings");
        const bookings = await response.json();

        let html = "<h3>All Bookings</h3>";

        bookings.forEach(booking=>{
            html += `
                <div style="margin:10px 0;padding:10px;border:1px solid #ccc;">
                    <p><b>Name:</b> ${booking.name}</p>
                    <p><b>Service:</b> ${booking.service}</p>
                    <p><b>Phone:</b> ${booking.phone}</p>
                </div>
            `;
        });

        document.getElementById("bookingList").innerHTML = html;

    }catch(error){
        console.log(error);
    }
}