import { random } from "../../../../logics/date";
import { AdsList } from "../../sampleAdsVideos"

const AdsSelector=()=>{
let v;
    while(!v){
        v=AdsList[random(0,AdsList?.length)]
    }
    return v;
}

export default AdsSelector