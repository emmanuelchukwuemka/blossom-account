import { mapApiKey } from "../env/getEnvs";

export default async function fetchAddressFromCoordinates(latitude: number, longitude: number) {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${mapApiKey}`
      );
      const data = await response.json();
  
      if (data.results.length > 0) {
        const fullAddress = data.results[0].formatted_address;
        // Save to database
      return  {fullAddress, latitude, longitude}
      }
    } catch (error) {
      console.error("Error fetching address:", error);
    }
  }
  