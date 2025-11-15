import moment from 'moment';

export const Months = [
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
    "December"
  ]
  
  export const Years = (() => {
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear + 27; // Complete up to the year 2050
    const yearsArray:string[] = [];
  
    for (let year = currentYear; year <= maxYear; year++) {
      yearsArray.push(year.toString());
    }
  
    return yearsArray;
  })();
  
  export const getPassedYears = (): string[] => {
    const currentYear:number =Number(new Date().getFullYear());
    const yearsArray:string[] = [];
  
    for (let i:number = 0; i < 10; i++) {
      yearsArray.push((currentYear - i).toString());
    }
  
    return yearsArray;
  };
  
  export const getPassedMonths = (): string[] => {
    const currentMonthIndex = new Date().getMonth();
    const months = [
      "January", "February", "March", "April", "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
  
    return months.slice(0, currentMonthIndex);
  };
  
  export const getRemainingMonths = (): string[] => {
    const currentMonthIndex = new Date().getMonth();
    const months = [
      "January", "February", "March", "April", "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
  
    return months.slice(currentMonthIndex,months?.length);
  };

  export const getCurrentMonthName = (): string => {
    const currentMonthIndex = new Date().getMonth();
    const months = [
      "January", "February", "March", "April", "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
  
    return months[currentMonthIndex];
  };
  
  export const getCurrentMonthsToEndOfYear = (): string[] => {
    const currentMonthIndex = new Date().getMonth();
    const months = [
      "January", "February", "March", "April", "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
  
    return months.slice(currentMonthIndex);
  };
  export const getMonthNumber = (monthName: string): number | null => {
    const months = [
      "January", "February", "March", "April", "May", "June", "July", "August",
      "September", "October", "November", "December"
    ];
  
    const monthIndex = months.findIndex((month) => month.toLowerCase() === monthName.toLowerCase());
  
    // Return null if the input month name is invalid
    if (monthIndex === -1) {
      return null;
    }
  
    // Return month number (1 to 12) based on the index + 1
    return monthIndex + 1;
  };
  


  export const generateUniqueString=(length:number)=>{ const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters?.length;
  let uniqueString = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charactersLength);
    uniqueString += characters.charAt(randomIndex);
  }

  return uniqueString;
  }
  let timeoutID:any=0;
export const fireAfterStop = (callBack:any,ms:number)=>{
if(timeoutID)clearTimeout(timeoutID);
timeoutID=setTimeout(()=>{
callBack()
},ms);

}


export function getMonthNameFromDate(dateString: string): string {
  //if(typeof dateString=="object")dateString=dateString[0];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const date = new Date(dateString);
  const monthIndex = date.getMonth();

  return months[monthIndex];
}

export function getYearFromDate(dateString: string): number {
  if(typeof dateString=="object")dateString=dateString?.[0];
  const date = new Date(dateString);
  return date.getFullYear();
}
export function calculateSMSCharges(message:string,charactersPerPage:number=70){
  return Math.ceil(message?.length/charactersPerPage);
}

export function getTimeAgoString(dateString: string): string {
  const now = moment();
  const targetDate = moment(dateString);
  const diffInSeconds = now.diff(targetDate, 'seconds');

  if (diffInSeconds < 60) {
    return `${diffInSeconds}s ago`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}m ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}h ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}d ago`;
  }
}

export function getGreeting(): string {
  const currentHour = new Date().getHours();

  if (currentHour >= 0 && currentHour < 12) {
    return "Good morning";
  } else if (currentHour >= 12 && currentHour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}

export function formatToNaira(value: string | number, showSymbol: boolean = false): string {
  if (typeof value === 'string') {
      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
      if (isNaN(numericValue)) {
          return '0';
      }
      return showSymbol ? numericValue.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', currencyDisplay: 'symbol' }) : numericValue.toLocaleString();
  } else if (typeof value === 'number') {
      return showSymbol ? value.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', currencyDisplay: 'symbol' }) : value.toLocaleString();
  } else {
      return '0';
  }
}


export const shareReferralLink = async (referralLink:string) => {
  try {
    // Check if the Web Share API is supported
    if (navigator.share) {
      await navigator.share({
        title: 'Check out swiftkonet!',
        text: 'Join and buy airtime , data and electricity bills effortlessly!',
        url: referralLink,
      });
      console.log('Successfully shared referral link.');
    } else {
      console.log('Web Share API not supported.');
    }
  } catch (error) {
    console.error('Error sharing referral link:', error);
  }
};

// Example usage:
export const validateNigerianAccountNumber=(accountNumber:string | number)=> {
  // Remove any whitespace from the account number
  if(typeof accountNumber=="number")accountNumber=accountNumber.toString();
  const cleanAccountNumber = accountNumber.replace(/\s/g, '');

  // Check if the account number is numeric and has the correct length (10 digits)
  const isValidLength = /^\d{10}$/.test(cleanAccountNumber);

  if (!isValidLength) {
    return false;
  }

  // Perform additional checks if needed based on the specific bank's account number format

  // Add your specific bank validation logic here if necessary

  // If no additional checks are needed, consider the account number as valid
  return true;
}


export const redirectToWhatsApp=(phoneNumber:string |  number, message:string)=>{
  // Format the phone number by removing non-numeric characters
  const formattedPhoneNumber = phoneNumber.toString().replace(/\D/g, '');
  // Create the WhatsApp URL with the formatted phone number and optional message
  const whatsappURL = `https://wa.me/${formattedPhoneNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  // Redirect to the WhatsApp URL
  window.location.href = whatsappURL;
}


export const getCurrentDateString=()=>{
  const options:any = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };

  const formattedDate = new Intl.DateTimeFormat('en-US', options).format(new Date());

  const dayWithSuffix = addDaySuffix(formattedDate);

  return `${dayWithSuffix}`;
}

const addDaySuffix=(dateString:string)=>{
  const dayWithoutSuffix = dateString.replace(/\d+(st|nd|rd|th)/, '');
  const day = parseInt(dayWithoutSuffix, 10);

  let suffix = 'th';
  if (day === 1 || day === 21 || day === 31) {
    suffix = 'st';
  } else if (day === 2 || day === 22) {
    suffix = 'nd';
  } else if (day === 3 || day === 23) {
    suffix = 'rd';
  }

  return dateString.replace(/\d+(st|nd|rd|th)/, `${day}${suffix}`);
}

export const replaceProtocol=(link:string)=>{
  // Check if the link starts with // and replace it with https://
  if (link.startsWith('//')) {
    return `https:${link}`;
  }

  // If the link doesn't start with //, return it as is
  return link;
}


export const CopyText= async (textToCopy:string) => {
  try {
    // Use the Clipboard API to write text to the clipboard
    const a=await navigator.clipboard.writeText(textToCopy);
  return a;
  } catch (error) {
 return false;
  }
};


export const convertToCamelCase = (inputString: string): string => {
  if (!inputString || typeof inputString !== 'string') {
    return ''; // Return an empty string if the input is invalid
  }

  // Trim leading and trailing spaces, and replace multiple spaces with a single space
  const trimmedString = inputString.trim().replace(/\s+/g, ' ');

  // Split the input string into words
  const words = trimmedString.split(' ');

  // Convert to camelCase
  const camelCaseWords = words.map((word, index) => {
    if (index === 0) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); // Capitalize the first letter of the first word
    } else {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); // Capitalize the first letter of subsequent words
    }
  });

  // Join the words to create the camelCase string
  const camelCaseString = camelCaseWords.join('');
  return camelCaseString;
};
export const removeChar = (inputString: string, charToRemove: string): string => {
  // Use regular expression to replace all occurrences of the specified character
  const regex = new RegExp(charToRemove, 'g');
  return inputString.replace(regex, '');
};

export const validatePhoneNumber = (phoneNumber: number | string) => {
  // Remove spaces and non-digit characters from the phone number
  const cleanedPhoneNumber = phoneNumber.toString().replace(/\D/g, '');

  // Check if the cleaned phone number is a valid format and length
  const isValidFormat = /^(070|080|090|091|081)[0-9]{8}$/.test(cleanedPhoneNumber);

  return isValidFormat;
};


export const getURL=()=>{
  if(location.pathname.includes("localhost")){
    return "https://sandbox.vtpass.com/api/"
  }
  else{
    return "https://api-service.vtpass.com/api/"
  }
}


export const getFormattedDate = () => {
  const today = new Date();
  const timeZoneOffset = 60; // Africa/Lagos Timezone or GMT +1

  // Adjust for GMT+1
  //today.setMinutes(today.getMinutes() + timeZoneOffset);

  // Extract year, month, day, hour, and minute components
  const year = today.getFullYear();
  const month = String(today.getMonth()+1).padStart(2, '0'); 
  const day = String(today.getDate()).padStart(2, '0');
  
  const hours = String(today.getHours()).padStart(2, '0');
  const minutes = String(today.getMinutes()).padStart(2, '0');
 console.log('hour is:',hours,"minute:",minutes)
 console.log({
  year,
  month,
  day,
  hours,
  minutes
})
  
  // Concatenate components in the specified format
  const formattedDate = `${year}${month}${day}${hours}${minutes}`;

  return formattedDate;
};

// Generate Request ID
export const generateRequestId = () => {
  const requestIdPrefix = getFormattedDate();
  const randomSuffix = Math.random().toString(36).substring(2, 14); // Random alphanumeric string

  // Concatenate the prefix and suffix
  console.log(requestIdPrefix);
  const requestId = `${requestIdPrefix}${randomSuffix}`;

  return requestId;
};

// Example usage




export function sortObjectsByDate2(objects: any[], dateProp: string) {
  // Sort the objects based on the provided date property
 


  objects.sort((a: any, b: any) => {
    // Convert the dateProp strings to Date objects for comparison
    const dateA: any = new Date(a[dateProp]);
    const dateB: any = new Date(b[dateProp]);

    // Sort by descending order of date (recently updated/added first)
    return dateB - dateA;
  });

  return objects;
}

export function percentage(total:number, percent:number) {
  return (total * percent) / 100;
}

export const formatNumberToReadable = (num: number): string => {
  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  } else if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  } else if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};

export const formatToCamelCase = (str: string): string => {
  return str
    .toLowerCase() // Convert the whole string to lowercase
    .replace(/[^a-zA-Z0-9]+(.)/g, (match, char) => char.toUpperCase()); // Capitalize letters after non-alphanumeric characters
};


export const getMySqlTimestamp = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = `0${date.getMonth() + 1}`.slice(-2);
  const day = `0${date.getDate()}`.slice(-2);
  const hour = `0${date.getHours()}`.slice(-2);
  const minute = `0${date.getMinutes()}`.slice(-2);
  const second = `0${date.getSeconds()}`.slice(-2);

  return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
};


export  function formatSecondsToMMSS(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const paddedMins = String(mins).padStart(2, "0");
  const paddedSecs = String(secs).padStart(2, "0");
  return `${paddedMins}:${paddedSecs}`;
}


/**
 * Parse all props that are JSON strings into actual JS values.
 * Works for objects, arrays, "null", and even broken arrays like: "url1,url2,url3"
 */
export function parseJsonProps<T extends Record<string, any>>(item: T): T {
  const parsed: any = {};

  for (const key in item) {
    const value = item[key];

    // Not a string → leave as-is
    if (typeof value !== "string") {
      parsed[key] = value;
      continue;
    }

    const trimmed = value.trim();

    // Convert "null"
    if (trimmed === "null") {
      parsed[key] = null;
      continue;
    }

    // If string looks like JSON → try parsing
    const looksLikeJson =
      (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"));

    if (looksLikeJson) {
      try {
        parsed[key] = JSON.parse(trimmed);
        continue;
      } catch {
        // continue to fallback
      }
    }

    // Special case: photos list separated by commas inside a JSON string
    if (key.toLowerCase() === "photos") {
      parsed[key] = trimmed.split(",").map((p:any) => p.trim());
      continue;
    }

    // Fallback → leave as string
    parsed[key] = value;
  }

  return parsed;
}
