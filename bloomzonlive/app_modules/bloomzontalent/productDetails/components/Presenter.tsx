import React, { useEffect, useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { View } from 'react-native-animatable'
import globStyle, { height } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import VideoPlayer_InPressenter from './presenter-sub-component/videoPlayer'
import Presenter_Buttons from './presenter-sub-component/Presenter_Buttons'
import Photos from './presenter-sub-component/Photos'
import Reviews from './presenter-sub-component/Reviews'
import HightLight from './presenter-sub-component/HightLight'
import Gallery from './presenter-sub-component/Gallery'
import { bloomzon_seller_store } from '../interface'
import { random } from '../../../../logics/date'
import ImageGalaryDisplay from './imageGaleryDisplay'
import PagerView from 'libs/PagerView'

interface props{
  store:bloomzon_seller_store
}
const Presenter:React.FC<props> = ({store}) => {



    const buttons=[
            {name:"Video",click:()=>{
              console.log("video clicked");
              setActive(0)
            }},
           {name: "Photos",click:()=>{
              setActive(1)
                
            }},
            {name:"Reviews",click:()=>{
              setActive(2)

            }},
            {name:"HightLights",click:()=>{
              setActive(3)

            }},
            {name:"Gallery",click:()=>{
              setActive(4)

            }},
            {name:"LIVE",click:()=>{
              setActive(5)
            }}
        ]
          const pagerViewRef = useRef<any  | typeof PagerView>(null);
        
    const [activeIndex,setActive]=useState<number>(0)
    useEffect(()=>{
        pagerViewRef.current?.setPage(activeIndex);
    },[activeIndex]);

    const handlePageChange = (event: { nativeEvent: { position: number } }) => {
        setActive(event.nativeEvent.position);
        console.log('Current Index:', event.nativeEvent.position);
      };
      const [showImagePlayer,setShowImagePlayer]=useState<boolean>(false);

      const [imagesList,setImagesList]=useState<string[]>([]);
      const componentsOrderByIndex=[
        <VideoPlayer_InPressenter url={store.videos[0]}/>,
        <Photos images={store.photos} setShowImagePlayer={(b:boolean)=>{
          setShowImagePlayer(b)
          setImagesList(store.photos)

        }}/>,
        <Reviews review={store.reviews[Math.floor(random(0,store.reviews?.length))]}/>,
        <HightLight/>,
        <Gallery images={store.gallery} handleSeeAll={()=>{
          setShowImagePlayer(true);
          setImagesList(store.gallery)

        }}/>,
        <VideoPlayer_InPressenter url={store.videos[0]}/>
      ]
  return (<>



    {showImagePlayer && <ImageGalaryDisplay   
  photos={imagesList||[]}
    buttons={buttons}
    activeIndex={activeIndex}
    setActive={setActive}
    
    setShowImagePlayer={setShowImagePlayer}
     />}
    <View style={styles.presenter}>

  <PagerView onPageSelected={handlePageChange} ref={pagerViewRef} style={{ width: '100%', height: 300,backgroundColor:Colors.black }} initialPage={0}>
        {componentsOrderByIndex.map((item:any, i:number) => (
        item
        ))}
      </PagerView> 

<View style={[globStyle.flexCenter,globStyle.flexItem]}>
<Presenter_Buttons activeIndex={activeIndex} setActive={setActive} buttons={buttons}/>
</View>

    </View>
</>  )
}

const styles=StyleSheet.create({
presenter:{
width:"100%",
height:'auto',
}
})

export default Presenter
