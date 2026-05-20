
    const loginForm = document.getElementById("loginForm");

    const toastElement = document.getElementById("liveToast");

    const toastMessage = document.getElementById("toastMessage");

    const toast = new bootstrap.Toast(toastElement);

    // Your Custom Credentials
    const correctEmail = "johndoe@gmail.com";

    const correctPassword = "1234";

    // Toast Function
    function showToast(message, success = true) {

      toastMessage.innerText = message;

      if (success) {

        toastElement.classList.remove("text-bg-danger");

        toastElement.classList.add("text-bg-success");

      } else {

        toastElement.classList.remove("text-bg-success");

        toastElement.classList.add("text-bg-danger");

      }

      toast.show();

    }

    // Form Submit
    loginForm.addEventListener("submit", function (e) {

      e.preventDefault();

      const email = document.getElementById("email").value;

      const password = document.getElementById("password").value;

      // Validation
      if (email === "" || password === "") {

        showToast(
          "Please fill all fields",
          false
        );

        return;

      }

      // Check Login
      if (
        email === correctEmail &&
        password === correctPassword
      ) {

        showToast("Login Successful");

      } else {

        showToast(
          "Invalid Email or Password",
          false
        );

      }

    });
