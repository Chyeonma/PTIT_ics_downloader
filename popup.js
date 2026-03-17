document.getElementById("exportBtn").onclick = async () => {
  const statusEl = document.getElementById("status");
  statusEl.textContent = "⏳ Đang tạo file ICS...";

  try {
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true});

    await chrome.scripting.executeScript({
      target: {tabId: tab.id},
      func: exportSchedule
    });

    statusEl.textContent = "✅ Đã tạo xong file ICS, kiểm tra tải xuống";
  } catch (error) {
    statusEl.textContent = "❌ Lỗi: " + (error.message || error);
  }
};


async function exportSchedule(){

try{

const apiUrl='https://uis.ptithcm.edu.vn/api/sch/w-locdstkbtuanusertheohocky';

const currentUserObj=JSON.parse(sessionStorage.getItem('CURRENT_USER'));
const token=currentUserObj.access_token;

const requestData={
filter:{hoc_ky:20252,ten_hoc_ky:""},
additional:{paging:{limit:100,page:1},ordering:[{name:null,order_type:null}]}
};

const res=await fetch(apiUrl,{
method:'POST',
headers:{
'Content-Type':'application/json',
'Authorization':'Bearer '+token
},
body:JSON.stringify(requestData)
});

const data=await res.json();


const timeMap={
1:{s:"070000",e:"074500"},
2:{s:"075000",e:"083500"},
3:{s:"084500",e:"093000"},
4:{s:"094000",e:"102500"},
5:{s:"103000",e:"111500"},
6:{s:"111500",e:"120000"},
7:{s:"130000",e:"134500"},
8:{s:"135000",e:"143500"},
9:{s:"144500",e:"153000"},
10:{s:"154000",e:"162500"},
11:{s:"163000",e:"171500"},
12:{s:"171500",e:"180000"},
13:{s:"180000",e:"184500"},
14:{s:"184500",e:"193000"},
15:{s:"193000",e:"201500"},
16:{s:"201500",e:"210000"}
};


let lines=[
"BEGIN:VCALENDAR",
"VERSION:2.0",
"PRODID:-//PTIT Schedule Export//VN",
"CALSCALE:GREGORIAN",
"METHOD:PUBLISH"
];


data.data.ds_tuan_tkb.forEach(tuan=>{
tuan.ds_thoi_khoa_bieu.forEach(mon=>{

if(!mon.ngay_hoc)return;

const dateStr=mon.ngay_hoc.split('T')[0].replace(/-/g,'');

const startTiet=mon.tiet_bat_dau;
const endTiet=mon.tiet_bat_dau+mon.so_tiet-1;

if(!timeMap[startTiet]||!timeMap[endTiet])return;

const uid=`${mon.ma_mon}-${dateStr}-${startTiet}@ptit`;

const description=
`Giảng viên: ${mon.ten_giang_vien}\\n`
+`Mã môn: ${mon.ma_mon}\\n`
+`Tín chỉ: ${mon.so_tin_chi || ""}\\n`;

const summary = `${mon.ten_mon} - ${mon.ma_lop}`;

lines.push(
"BEGIN:VEVENT",
`UID:${uid}`,
`DTSTAMP:${dateStr}T000000Z`,
`DTSTART;TZID=Asia/Ho_Chi_Minh:${dateStr}T${timeMap[startTiet].s}`,
`DTEND;TZID=Asia/Ho_Chi_Minh:${dateStr}T${timeMap[endTiet].e}`,
`SUMMARY:${summary}`,
`LOCATION:${mon.ma_phong}`,
`DESCRIPTION:${description}`,
"END:VEVENT"
);

});
});

lines.push("END:VCALENDAR");

const ics=lines.join('\r\n');

const blob=new Blob([ics],{type:'text/calendar'});

const url=URL.createObjectURL(blob);

const a=document.createElement('a');
a.href=url;
a.download='LichHoc_PTIT.ics';
a.click();

URL.revokeObjectURL(url);

}catch(e){
alert("Lỗi: "+e.message);
}

}