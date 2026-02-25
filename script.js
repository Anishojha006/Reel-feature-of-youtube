const videos = [
  { 
        isMuted :true,
    channelName: "TechWithArjun",
    profilePhoto: "https://randomuser.me/api/portraits/men/11.jpg",
    description: "Coding tips",
    isLiked: false,
    likeNumber: 15420,
    isDisliked: false,
    shareNumber: 321,
    commentNumber: 845,
    isSubscribed: false,
    video: "Reels/1.mp4",
  },
  {    isMuted :true,
    channelName: "TravelWithRiya",
    profilePhoto: "https://randomuser.me/api/portraits/women/22.jpg",
    description: "Ocean vibes",
    isLiked: true,
    likeNumber: 28765,
    isDisliked: false,
    shareNumber: 542,
    commentNumber: 1290,
    isSubscribed: true,
    video: "Reels/2.mp4",
  },
  {    isMuted :true,
    channelName: "DailyFitness",
    profilePhoto: "https://randomuser.me/api/portraits/men/33.jpg",
    description: "Stay fit",
    isLiked: false,
    likeNumber: 9870,
    isDisliked: false,
    shareNumber: 210,
    commentNumber: 432,
    isSubscribed: false,
    video: "Reels/3.mp4",
  },
  {    isMuted:true,
    channelName: "FoodieDiaries",
    profilePhoto: "https://randomuser.me/api/portraits/women/44.jpg",
    description: "Food love",
    isLiked: true,
    likeNumber: 41230,
    isDisliked: false,
    shareNumber: 890,
    commentNumber: 2201,
    isSubscribed: true,
    video: "Reels/4.mp4",
  },
  {  isMuted:true,
    channelName: "GamingZone",
    profilePhoto: "https://randomuser.me/api/portraits/men/55.jpg",
    description: "Pro gamer",
    isLiked: false,
    likeNumber: 65210,
    isDisliked: true,
    shareNumber: 1340,
    commentNumber: 3450,
    isSubscribed: false,
    video: "Reels/5.mp4",
  },
  {  isMuted:true,
    channelName: "MotivationHub",
    profilePhoto: "https://randomuser.me/api/portraits/men/66.jpg",
    description: "Stay strong",
    isLiked: true,
    likeNumber: 72300,
    isDisliked: false,
    shareNumber: 1500,
    commentNumber: 4100,
    isSubscribed: true,
    video: "Reels/6.mp4",
  },
  {   isMuted:true,
    channelName: "StyleWithAnanya",
    profilePhoto: "https://randomuser.me/api/portraits/women/77.jpg",
    description: "Daily style",
    isLiked: false,
    likeNumber: 18450,
    isDisliked: false,
    shareNumber: 376,
    commentNumber: 980,
    isSubscribed: false,
    video: "Reels/7.mp4",
  },
  {  isMuted:true,
    channelName: "CodeMaster",
    profilePhoto: "https://randomuser.me/api/portraits/men/88.jpg",
    description: "Dev life",
    isLiked: true,
    likeNumber: 90540,
    isDisliked: false,
    shareNumber: 2100,
    commentNumber: 5600,
    isSubscribed: true,
    video: "Reels/8.mp4",
  },
  {  isMuted:true,
    channelName: "NatureExplorer",
    profilePhoto: "https://randomuser.me/api/portraits/men/19.jpg",
    description: "Nature trip",
    isLiked: false,
    likeNumber: 27890,
    isDisliked: false,
    shareNumber: 602,
    commentNumber: 1344,
    isSubscribed: false,
    video: "Reels/9.mp4",
  },
  { isMuted:true,
    channelName: "CreativeWorld",
    profilePhoto: "https://randomuser.me/api/portraits/women/91.jpg",
    description: "Art vibes",
    isLiked: true,
    likeNumber: 33450,
    isDisliked: false,
    shareNumber: 780,
    commentNumber: 1890,
    isSubscribed: true,
    video: "Reels/10.mp4",
  },
];
const reels = document.querySelector(".reels");
function addReels(){
  let clutter = "";
videos.forEach((obj, idx) => {
  clutter += `<div class="reels-container">
  <div class="mute" id=${idx}>
        ${obj.isMuted? ' <i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>'}
          
       </div>
            <div class="video">
                 <video autoplay loop ${obj.isMuted?'muted':''}  src="${obj.video}"></video>
            </div>
            <div class="bottom">
                <div class="details">
                    <div class="profileimg">
                        <img src="${obj.profilePhoto}">
                    </div>
                    <div class="Name">
                        <h6>${obj.channelName}</h6>
                    </div>
                    <div   class="Subscribe_button">
                        <button id=${idx} class="btn">${obj.isSubscribed ? "Unsubscribe" : "Subscribe"}</button>
                    </div>
                </div>
              <div class="bottom_playbtn">
                <img class="play_btn" src="arrow-right.png" alt="">
                <h4>${obj.description}</h4>
              </div>
            </div>
            <div class="right">
               <div class="icons">
                <div id=${idx} class="like">
                    <div  class="like-icon">
                    ${obj.isLiked
      ? '<i class="ri-thumb-up-fill liked"></i>'
      : '<i class="ri-thumb-up-line"></i>'
    }</div>
                    <p>${obj.likeNumber}</p>
                </div>
                <div id=${idx} class="dislike">
                    <div class="dislike-icon">
                        ${obj.isDisliked ? '<i class="ri-thumb-down-fill"></i>' : '<i class="ri-thumb-down-line"></i>'}
                    </div>
                </div>
                <div class="comments">
                    <div class="comments-icon">
                        <i class="ri-chat-1-line"></i>
                    </div>
                    <p>${obj.commentNumber}</p>
                </div>
                <div class="share">
                    <div class="share-icon">
                        <i class="ri-share-line"></i>  
                    </div>
                    <p>${obj.shareNumber}</p>
                </div>

               </div>
            </div>
        </div>`;
});
reels.innerHTML = clutter;
}
addReels();
reels.addEventListener("click", function (dets) {
  if(dets.target.className ==="like"){
     if (!videos[dets.target.id].isLiked){
    
    videos[dets.target.id].likeNumber++;
    videos[dets.target.id].isLiked = true;
    videos[dets.target.id].isDisliked= false;
    addReels();
  } else {
    videos[dets.target.id].likeNumber--;
    videos[dets.target.id].isLiked = false;
    addReels();
  }
  }
  if(dets.target.className ==="dislike"){
   if(!videos[dets.target.id].isDisliked){
    videos[dets.target.id].isDisliked =true;
   
    if(videos[dets.target.id].isLiked){
       videos[dets.target.id].isLiked=false;
       videos[dets.target.id].likeNumber--;
    }
      addReels();
   }else{
     videos[dets.target.id].isDisliked =false;
      addReels();
   }
  }
  if(dets.target.className === "btn"){
    if(!videos[dets.target.id].isSubscribed){
      console.log("working");
      
      videos[dets.target.id].isSubscribed =true;
      addReels();
    }
    else{
       videos[dets.target.id].isSubscribed =false;
       addReels();
    }
  }
  if(dets.target.className==="mute"){
    console.log("cool");
    
    if(!videos[dets.target.id].isMuted ){
      console.log("second working");
      videos[dets.target.id].isMuted =true;
      addReels();
      console.log(videos);
      
    }
    else{
      videos[dets.target.id].isMuted =false;
      addReels();
      console.log(videos);
    }
    
  }
  
});
