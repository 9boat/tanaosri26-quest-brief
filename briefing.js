// Content for the short route. Each stop is tied to a section of the full game.
function briefingStops(d, data, t, fmt) {
  const legs=d.sections.map(id=>data.sections[id]);
  const first=legs.find(l=>data.stations[l.to].cutoff);
  const gate=data.stations[first.to];
  const last=legs.at(-1);
  const time=fmt(gate.cutoff);
  const name=gate.code==='A1·2'?t('A1 บ่อหวี รอบ 2','A1 Bor Wee, pass 2'):gate.code;
  const stops=[];
  function stop(leg,title,body,choices,result){
    stops.push({leg,title,body,choices,result});
  }
  stop(legs[0],t('ริบบิ้นพาไปคนละทางกับนาฬิกา','The ribbons disagree with your watch'),
    t('ตรงทางแยก GPX ชี้ไปทางที่มีป้าย WRONG WAY คุณจะทำอย่างไร?','Your GPX leads past a WRONG WAY sign. What do you do?'),
    [t('เดินตาม GPX ต่อ','Follow the GPX'),t('ย้อนกลับไปตามริบบิ้นและป้าย','Turn back and follow the markers')],
    [t('เส้นทางในนาฬิกาอาจเป็นเส้นเก่า','The GPX may be outdated.'),t('คุณกลับมาอยู่บนเส้นทางที่ทีมงานดูแล','You rejoin the marked course.')],
  );
  stops.at(-1).rule=t('เชื่อริบบิ้นและป้ายสนาม เห็น WRONG WAY ให้ย้อนกลับทันที','Follow course markings. Turn back at WRONG WAY signs.');
  const before=fmt(gate.cutoff-5);
  stop(first,name+' · '+first.kmEnd+' '+t('กม.','km'),
    t('ถึงเวลา '+before+' ถ้าพัก 8 นาที จะออกทัน COT '+time+' ไหม?', 'You arrive at '+before+'. Can you stop for 8 minutes and leave by '+time+'?'),
    [t('เหลือเวลาพักได้ 5 นาที','Only 5 minutes to spare'),t('พักได้ 8 นาทีเพราะมาถึงแล้ว','I arrived on time, so 8 is fine')],
    [t('ออกพอดีเวลาตัด ไม่มีเวลาเผื่อ','That leaves no buffer.'),t('จะออก '+fmt(gate.cutoff+3)+' ช้ากว่าเวลาตัด 3 นาที','You leave at '+fmt(gate.cutoff+3)+', 3 minutes late.')]);
  stops.at(-1).rule=t('ต้องออกจาก ','Leave ')+name+t(' ภายใน ',' by ')+time+t(' · เส้นชัยดูเวลาถึง',' · Finish uses arrival time.');
  if(d.id==100){
    stop(legs[5],t('กลับถึงอุทยานแล้ว','Back at the park'),t('กม. 43 เห็นเส้นชัยตรงหน้า ที่ A3 จะจัดเวลาอย่างไร?','At km 43 you can see the finish. How will you use A3?'),
      [t('นั่งพักยาว ค่อยดูเวลาที่ A4','Take a long break first'),t('จัดไฟ เสื้อ อาหาร แล้วออกตามแผน','Prepare light, layers and food, then leave')],
      [t('เวลาสำรองจะลดลงก่อนช่วง 11 กม.','That eats into the next 11 km.'),t('คุณเตรียมพร้อมสำหรับช่วงมืด','You are ready for the night section.')]);
    stops.at(-1).rule=t('A3 ปิด 20:00 และ A4 ปิด 22:00 ห่างกันเพียงสองชั่วโมง','Only two hours separate A3 at 20:00 and A4 at 22:00.');
  }
  const hot=d.id==10?legs[1]:d.id==25?legs[1]:d.id==50?legs[1]:legs[9];
  stop(hot,t('แดดแรงขึ้นระหว่างไต่','The climb heats up'),
    d.id==10?t('พ้นลันดา เหลือทางขึ้นน้ำตกเก้าโจน 3 กม. D+ 300 ม.','After Landa the waterfall climb gains 300 m over 3 km.'):
    d.id==50?t('ทางขึ้นกระโจมยาว 13 กม. มีช่วง V-shape ปีนรากไม้','The 13 km Kra Jom climb includes a V-shaped root scramble.'):t('เมื่อแดดแรงขึ้น คุณจะรักษาจังหวะอย่างไร?','How do you adapt to the heat?'),
    [t('คุมแรงและลดเพซแต่เนิ่น ๆ','Ease off early'),t('พยายามรักษาเพซเดิม','Hold the same pace')],
    [t('คุณเก็บแรงไว้สำหรับช่วงต่อไป','You save effort for later.'),t('การรักษาเพซเดิมอาจใช้แรงเพิ่ม','The same pace may cost more effort.')]);
  stops.at(-1).rule=t('เตรียมรับความร้อน เติมน้ำที่จุดบริการ พกเกลือแร่เอง','Plan for heat, refill at aid stations and carry your electrolytes.');
  if(d.id!=10){
    stop(legs.at(-3),t('ออกจาก A7 ห้วยน้ำขาว','Leaving A7 Huay Nam Khao'),t('ข้างหน้าคือเขาแหลม 3.7 กม. D+ 800 ม. คุณจะเติมน้ำที่ไหน?','Khao Laem gains 800 m over 3.7 km. Where will you refill?'),
      [t('รอถึง CP2','Wait for CP2'),t('เติมที่ A7 ก่อนออก','Refill at A7')],
      [t('คุณจะเจอแค่จุดเช็กอินบนยอด','Only a check-in awaits at the summit.'),t('มีน้ำพร้อมสำหรับช่วงที่ไม่มีจุดเติม','You have water for the stretch without refills.')]);
    stops.at(-1).rule=t('A7 ถึงเส้นชัย 14 กม. ไม่มีสัญญาณ CP2 และ CP3 เช็กอินเท่านั้น บรีฟแนะนำออกจาก A7 ด้วยน้ำ 1.5–2 ลิตรขึ้นไป','No signal for 14 km after A7. CP2 and CP3 are check-in only. The briefing recommends leaving A7 with 1.5–2 L or more.');
  }
  stop(last,t('เพื่อนร่วมทางบาดเจ็บ','An injured runner'),t('โทรศัพท์ไม่มีสัญญาณ มีนักวิ่งอีกคนกำลังตามมา','There is no signal. Another runner is approaching.'),
    [t('อยู่ด้วยและฝากคนที่ตามมาแจ้งทีมงาน','Stay and ask the next runner to alert staff'),t('รอให้โทรศัพท์มีสัญญาณก่อน','Wait for phone reception')],
    [t('มีคนอยู่ด้วยและมีคนส่งข่าว','Someone stays and someone alerts staff.'),t('ทีมงานอาจได้รับข่าวช้า','The team may hear about it late.')]);
  stops.at(-1).rule=t('อยู่กับผู้บาดเจ็บ ฝากข่าวผ่านนักวิ่ง สวีปเปอร์ หรือสถานี ถ้าโทรได้ใช้เบอร์บน BIB แจ้งเลข BIB และตำแหน่ง','Stay with the runner. Relay via runners, sweepers or stations. If connected, call the number on your bib with bib number and location.');
  if(d.id==10){
    stop(last,t('ขากลับจากน้ำตก','Leaving the waterfall'),t('ปีนี้ต้องย้อนขึ้นน้ำตกอีกรอบไหม?','Is there another climb back up the waterfall this year?'),
      [t('ย้อนขึ้นอีกครั้ง','Climb back up'),t('ตามป้ายกลับเส้นชัย','Follow signs to the finish')],
      [t('คุณอาจกำลังตามเส้นทางเก่า','You may be following an old route.'),t('เส้นทางปีนี้ปรับแล้ว','The course changed this year.')]);
    stops.at(-1).rule=t('ปีนี้ไม่ย้อนขึ้นน้ำตก จาก WS-B อีก 2 กม. เข้าเส้นชัย','No repeat climb. From WS-B it is 2 km to the finish.');
  }
  return stops;
}
