import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useShoppingAddress = () => {
const address=useSelector((prop:any)=>prop?.appState?.Address)
 return address
};