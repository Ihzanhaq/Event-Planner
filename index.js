let eventDetails = JSON.parse(localStorage.getItem("events")) || [];

const addEvent = () => {
  if (eventName.value !== "" && date.value !== "" && loc.value !== "") {
    let eName = eventName.value;
    let eDate = date.value;
    let eLoc = loc.value;
    let event = { eName, eDate, eLoc };
    console.log(event);
    eventDetails.push(event);
    localStorage.setItem("events", JSON.stringify(eventDetails));
  } else {
    alert("Please fill all the fields");
  }
};

const displayEvents = () => {
  eventDetails.map(
    (eachEvent, index) =>
      (result.innerHTML += `<tr>
            <th scope="row">${index + 1}</th>
            <td>${eachEvent.eName}</td>
            <td>${eachEvent.eDate}</td>
            <td>${eachEvent.eLoc}</td>
            <td><button onclick="editEvent(${index})" class="btn btn-warning me-2">Edit</button>       
             <button onclick="deleteEvent(${index})" class="btn btn-danger">Delete</button>
             </td>
          </tr>`)
  );
};

displayEvents();

const editEvent = (index) => {
  eventName.value = eventDetails[index].eName;
  date.value = eventDetails[index].eDate;
  loc.value = eventDetails[index].eLoc;
  eventDetails.splice(index, 1);
  localStorage.setItem("events", JSON.stringify(eventDetails));
};

const deleteEvent = (index) => {
  eventDetails.splice(index, 1);
  localStorage.setItem("events", JSON.stringify(eventDetails));
};
