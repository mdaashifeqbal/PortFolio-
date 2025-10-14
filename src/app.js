const result = document.getElementById("result");
form.addEventListener("submit", function (e) {
  const formData = new FormData(form);
  e.preventDefault();
  var object = {};
  formData.forEach((value, key) => {
    object[key] = value;
  });
  var json = JSON.stringify(object);
  result.innerHTML = "Please wait...";

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: json
  })
    .then(async (response) => {
      let json = await response.json();
      if (response.status == 200) {
        result.innerHTML = json.message;
        result.classList.remove("text-gray-500");
        result.classList.add("text-green-500");
      } else {
        console.log(response);
        result.innerHTML = json.message;
        result.classList.remove("text-gray-500");
        result.classList.add("text-red-500");
      }
    })
    .catch((error) => {
      console.log(error);
      result.innerHTML = "Something went wrong!";
    })
    .then(function () {
      form.reset();
      setTimeout(() => {
        result.style.display = "none";
      }, 5000);
    });
});




// GSAP animation Code

const mm=gsap.matchMedia();

mm.add("(max-width:600px)",()=>{
 let tl = gsap.timeline();
      tl.from(".logo h2", {
        opacity: 0,
        y: -30,
        duration: 1.5,
        ease: "power3.out"
      });

})

  // 👉 For desktop and larger
    mm.add("(min-width:601px)", () => {
      let tl = gsap.timeline();
      tl.from(".logo h2", {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: "power3.out"
      });

      tl.from(".rightNav a",{
        opacity:0,
        y:-30,
        duration:1,
        stagger:0.5
      })

      
    });