const form = document.getElementById("reservation-form");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const name = document.getElementById("name").value;

  alert(
    "Thank you " +
    name +
    "! Your table has been booked successfully."
  );

  form.reset();

});