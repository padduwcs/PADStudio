// Thay dòng này bằng dòng music(...) mà lệnh song in ra, rồi vẽ thế giới của phim bạn.
music('to-mo');
// Bảng tiếng nào làm việc gì. Có tệp nhạc thì lấy tiếng thật và khai để motion đo:
// const TRAM=hits('bass'),NOI=notes(0,D,{low:60});follow('trầm',TRAM);follow('nổi',NOI);

film(t=>{
 c.fillStyle='#101820';c.fillRect(0,0,W,H);
 dot(W/2,H/2,U*(110+90*pulse()),COL.amber);
});
