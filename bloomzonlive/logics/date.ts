import moment from "moment";




export function safeParseObjectProps<T extends Record<string, any>>(obj: T): T {
  const parsed: any = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      const trimmed = value.trim();
      // check if looks like JSON array or object
      if (
        (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
        (trimmed.startsWith("[") && trimmed.endsWith("]"))
      ) {
        try {
          parsed[key] = JSON.parse(trimmed);
          continue;
        } catch (e) {
          // invalid JSON, keep original
        }
      }
    }
    parsed[key] = value;
  }

  return parsed;
}

export const generateTimePricing = () => {
    const intervals = [];
    let currentInterval = 30; // Start with 30 seconds
    const maxInterval = 5 * 60 * 60; // 5 hours in seconds
    const basePricePer30Sec = 0.2; // Price for the first 30s
  
    while (currentInterval <= maxInterval) {
      // Calculate hours, minutes, and seconds for the current interval
      const hours = Math.floor(currentInterval / 3600);
      const minutes = Math.floor((currentInterval % 3600) / 60);
      const seconds = currentInterval % 60;
  
      // Format the time as a string
      let formattedTime = '';
      if (hours > 0) formattedTime += `${hours}h `;
      if (minutes > 0) formattedTime += `${minutes}m `;
      if (seconds > 0) formattedTime += `${seconds}s`;
  
      // Calculate the price based on 30-second increments
      const price = (currentInterval / 30) * basePricePer30Sec;
  
      // Push an object with the time and price to the intervals array
      intervals.push({
        time: formattedTime.trim(),
        timestamp: currentInterval.toString(),
        price: parseFloat(price.toFixed(2)) // round to 2 decimal places
      });
  
      // Increment intervals in increasing steps
      if (currentInterval < 60) {
        currentInterval += 30; // Add 30 seconds until we reach 1 minute
      } else if (currentInterval < 5 * 60) {
        currentInterval += 30; // Add 30 seconds until we reach 5 minutes
      } else if (currentInterval < 30 * 60) {
        currentInterval += 60; // Add 1 minute until we reach 30 minutes
      } else if (currentInterval < 60 * 60) {
        currentInterval += 5 * 60; // Add 5 minutes until we reach 1 hour
      } else {
        currentInterval += 15 * 60; // Add 15 minutes until we reach 5 hours
      }
    }
  
    return intervals;
  };
  
  export interface timePrice{
    time:string,
    timestamp:number,
    price:number
  }
  export const generateUid = () => {
    const timestamp = Date.now().toString(36); // Convert the current timestamp to a base-36 string
    const randomString = Math.random().toString(36).substring(2, 10); // Generate a random base-36 string
  
    return `${timestamp}-${randomString}`; // Combine timestamp and random string for uniqueness
  };
  export function truncateString(str:string, maxLength:number,prefix?:any) {
    if (str?.length > maxLength) {
      return str.slice(0, maxLength) +(" "+(prefix||"..")); // Truncate and add ellipsis
    }
    return str; // Return the string as is if it's shorter than or equal to maxLength
  }
  
export  function random(min:number, max:number) {
    return Math.floor(Math.random() * (max - min+1) + min);
  }
  
 export const romanToInt = (roman: string): number => {
    const romanMap: Record<string, number> = {
      I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000,
    };
  
    let total = 0;
    for (let i = 0; i < roman.length; i++) {
      const current = romanMap[roman[i].toUpperCase()];
      const next = romanMap[roman[i + 1]?.toUpperCase()];
      if (next && current < next) {
        total -= current;
      } else {
        total += current;
      }
    }
    return total;
  };

  export function numberToRoman(num: number): string {
    if (!Number.isInteger(num) || num <= 0 || num > 3999) {
        throw new Error("Input must be an integer between 1 and 3999.");
    }

    const key = [
        ["", "M", "MM", "MMM"], // Thousands
        ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"], // Hundreds
        ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"], // Tens
        ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"] // Ones
    ];

    const digits = String(num).padStart(4, "0").split("").map(Number);

    return key[0][digits[0]] + key[1][digits[1]] + key[2][digits[2]] + key[3][digits[3]];
}


export const parse=(data:any)=>{
  try{
  if(typeof data=='string')return JSON.parse(data);
  else return data
  }
  catch(err:any){
    return null
  }
}


export const getTimeRemaining = (targetDateStr:string) => {
  const targetDate = moment(targetDateStr);
  const now = moment();

  if (now.isAfter(targetDate)) {
    return "The date has passed!";
  }

  const duration = moment.duration(targetDate.diff(now));

  if (duration.days() > 0) {
    return `${duration.days()}  days to go`;
  } else if (duration.hours() > 0) {
    return `${duration.hours()} hours to go`;
  } else if (duration.minutes() > 0) {
    return `${duration.minutes()} minutes to go`;
  } else {
    return `${duration.seconds()} seconds to go`;
  }
}
export const getErrorMessage=(error:any)=>{
  const errorMessage =
        error.response?.data?.message || // Message from API response
        error.response?.data?.error || // Message from API response
        error.message || // Default error message
        "An unknown error occurred"; // Fallback message
        return errorMessage
}

export const encodeNumber = (num:number) => btoa(num.toString());

// Decode back to number
export const decodeNumber = (encoded:string) => parseInt(atob(encoded));




export const convertObjectValuesToString = (obj: Record<string, any>): Record<string, any> => {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      typeof value === "object" && value !== null ? JSON.stringify(value) : value,
    ])
  );
};


export const parseJSONStringValues = (obj: Record<string, any>): Record<string, any>|any => {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => {
      try {
        return [key, typeof value === "string" && (value.startsWith("{") ||value.startsWith("[")) ? parse(value) : value];
      } catch {
        return [key, value]; // Return original value if parsing fails
      }
    })
  );
};


export function formatCallDuration(totalSeconds: number): string {
  if (!totalSeconds) return "0s";
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}




export function timeFromNow(isoDate: string): string {
  const now = moment();
  const target = moment(isoDate);

  let diff = target.diff(now); // can be negative
  const past = diff < 0;
  diff = Math.abs(diff);

  const duration = moment.duration(diff);

  const years = duration.years();
  const months = duration.months();
  const days = duration.days();
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();

  const parts: string[] = [];
  if (years) parts.push(`${years}y`);
  if (months) parts.push(`${months}mo`);
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  if (seconds) parts.push(`${seconds}s`);

  const str = parts.length > 0 ? parts.join(" ") : "0s";
  return past ? `${str} ago` : `in ${str}`;
}


