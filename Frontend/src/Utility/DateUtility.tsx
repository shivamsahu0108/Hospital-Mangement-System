const formatDate = (dateString: any) => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const date = new Date(dateString);
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};
const formatAadhaar = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 12);
  const parts = digits.match(/.{1,4}/g);
  return parts ? parts.join("-") : "";
};
const dateAndTime = (dateString: any) => {
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];
  const days = [
    "Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",
  ];

  const date = new Date(dateString);

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const dayOfWeek = days[date.getDay()];

  let hours = date.getHours();
  const minutes = date.getMinutes();

  const anteMeridiem = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${dayOfWeek}, ${month} ${day}, ${year} at ${hours}:${formattedMinutes} ${anteMeridiem}`;
};
const showDate = (dateString: any) => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  

  const date = new Date(dateString);

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  return `${month} ${day}, ${year}`;
};
const showTime = (dateString: any) => {
  const date = new Date(dateString);
  let hours = date.getHours();
  const minutes = date.getMinutes();

  const anteMeridiem = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${hours}:${formattedMinutes} ${anteMeridiem}`;
};
export { formatDate, formatAadhaar, dateAndTime, showTime , showDate};
