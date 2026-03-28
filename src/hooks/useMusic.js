import { useState } from "react"

const songs =[{ id: 1,
    title:"Everybody Loves Somebody" ,
    artist: "Dean Martin",
    url:"/songs/Dean Martin - Everybody Loves Somebody (Official Audio).mp3",
    duration:166

}
,
{
    id: 2,
    title:"Strangers in the Night" ,
    artist: "Frank Sinatra",
    url:"/songs/Frank Sinatra - Strangers In The Night (Audio).mp3",
    duration:164


}
,
{
    id: 3,
    title:"Still With You" ,
    artist: "Jungkook",
    url:"/songs/Still With You.mp3",
    duration:239


}

]

export const useMusic = ()=>{

    const [allSongs, setAllSongs]= useState(songs)

     const [currentTrack, setCurrentTrack]= useState(songs[0])
     const [currentTrackIndex, setCurrentTrackIndex]= useState(0)
     const [currentTime, setCurrentTime] = useState(0)
     const [duration, setDuration] = useState(0)
     const[volume, setVolume] = useState(1)
     const [isPlaying, setIsPlaying] = useState(false)

     const handlePlaySong =(song, index)=>{

        setCurrentTrack(song)
        setCurrentTrackIndex(index)

     }

     const nextTrack= ()=>{

        setCurrentTrackIndex((prev) =>{

            const nextIndex = (prev+1) % allSongs.length 
            setCurrentTrack(allSongs[nextIndex])
            return nextIndex // next Index btw

        }

        )

        //tIsPlaying(true)

        

     }

      const prevTrack= ()=>{

        setCurrentTrackIndex((prev) =>{

            const prevIndex = prev===0? allSongs.length-1 : prev-1
            setCurrentTrack(allSongs[prevIndex])
            return prevIndex // next Index btw

            

        }

        )

        

     }

   















    const formatTime = (time) => {

        if(isNaN(time) || !time) return "0:00"



    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)

    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`
}


const play =()=> setIsPlaying(true);

const pause= ()=> setIsPlaying(false);









    return {allSongs,
         handlePlaySong,
          currentTrack,
           currentTrackIndex, 
           currentTime, 
           setCurrentTime,
        formatTime,
    duration,
setDuration,
nextTrack,
prevTrack,
play,
pause,
isPlaying,
volume,
setVolume}





}