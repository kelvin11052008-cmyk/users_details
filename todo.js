<table id="td" border="1px">
  <tr>
    <td>Name</td>
    <td>Age</td>
    <td>Email</td>
    <td>Course</td>
    <td>Gender</td>
  </tr>
</table>

<script>
  function stdetail() {
    // 1. Grab the values from the inputs AFTER the button is clicked
    var stName = document.getElementById("name").value;
    var stAge = document.getElementById("age").value;
    var stEmail = document.getElementById("email").value;
    var stcourse = document.getElementById("course").value;
    
    // 2. Grab the checked gender radio button
    var stGender = document.querySelector('input[name="gender"]:checked').value;
    
    // 3. Find your table
    var table = document.getElementById("td");

    // 4. Create a brand new HTML row with all the data
    var newRowHtml = "<tr>" +
                       "<td>" + stName + "</td>" +
                       "<td>" + stAge + "</td>" +
                       "<td>" + stEmail + "</td>" +
                       "<td>" + stcourse + "</td>" +
                       "<td>" + stGender + "</td>" +
                     "</tr>";

    // 5. Add this new row to the bottom of your table
    table.innerHTML = table.innerHTML + newRowHtml;
  }
</script>