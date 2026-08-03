# 🤖 표현식 스크립트

### [Add Posterize Time Expression (v2.2)](Add_Posterize_Time_Expression.jsx)

선택한 모든 속성에 `posterizeTime(fps)` 표현식을 추가해요. 기본 `fps`는 현재 프레임레이트의 절반이며, 기존 표현식은 그대로 보존해요.

---

### [Add Simple Loop Expression (v1.2)](Add_Simple_Loop_Expression.jsx)

선택한 모든 속성에 루프 표현식을 추가해요. 팝업에서 루프 방식을 바꾸거나 `Enter` 키를 눌러 기본값을 바로 적용할 수 있어요.

루프 방향:
- `loopIn()`
- `loopOut()` — 기본값

루프 종류:
- `cycle` — 기본값
- `pingpong`
- `offset`
- `continue`

참조할 키프레임 수:
- `0` — 기본값
- 원하는 개수 `X`

---

### [Append To Expression (v1.0)](Append_To_Expression.jsx)

표현식이 들어 있는 선택 속성의 코드 끝에 새 코드를 덧붙여요.

---

### [Apply Maintain Stroke Width Expression (v1.0)](Apply_Maintain_Stroke_Width_Expression.jsx)

현재 컴포지션의 모든 레이어를 검색해 `Stroke Width` 속성을 찾고, 레이어 크기가 바뀌어도 화면에서 선 두께가 일정하게 보이도록 표현식을 적용해요.

---

### [Disable Selected Expressions (v1.0)](Disable_Selected_Expressions.jsx)

선택한 모든 속성의 표현식을 꺼요.

---

### [Enable Selected Expressions (v1.0)](Enable_Selected_Expressions.jsx)

선택한 모든 속성의 표현식을 켜요.

---

### [Find All Expressions (v1.0)](Find_All_Expressions.jsx)

현재 프로젝트에서 활성화된 표현식을 전부 찾아서 알려줘요. Lottie용 컴포지션을 정리할 때 유용해요.

---

### [Fix Fresh Pickwhip Expression (v2.2)](Fix_Fresh_Pickwhip_Expression.jsx)

픽휩으로 방금 연결한 표현식 끝에 `.value;`를 붙여요.

---

### [Set Simple Time Remap Loop (v2.1)](Set_Simple_Time_Remap_Loop.jsx)

타임 리매핑을 자동으로 켜고 필요한 키프레임을 만든 다음, 레이어가 끊김 없이 반복되도록 `loopOut()` 표현식을 적용해요.

---

### [Toggle Maintain Scale Expression (v2.1)](Toggle_Maintain_Scale_Expression.jsx)

레이어의 Z 위치가 바뀌어도 화면에서 보이는 크기를 유지하는 표현식을 켜거나 꺼요.

---

### [Update Expressions (v1.1)](Update_Expressions.jsx)

프로젝트에서 지정한 표현식 코드를 찾아 새 표현식으로 한꺼번에 바꿔요.

---

### [Update Stroke Weight Expressions (v1.0)](Update_Stroke_Weight_Expressions.jsx)

인터넷에 여러 버전으로 돌아다니는 `Maintain Stroke Weight` 표현식 중 흔히 쓰이는 구식을 찾아, 0% 스케일도 더 안정적으로 처리하는 버전으로 바꿔요.

기존 코드:

`value / length(toComp([0,0]), toComp([0.7071,0.7071])) || 0.001;`

변경할 코드:

`s = length(toComp([0,0]),toComp([0.7071,0.7071])); (s) ? value / s : 0;`
