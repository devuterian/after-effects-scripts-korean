# 💎 키프레임 스크립트

### [Add Opacity Keyframe At Current Time (v1.0)](Add_Opacity_Keyframe_At_Current_Time.jsx)

선택한 불투명도 속성마다 `HOLD` 키프레임 두 개를 추가해요. 컴포지션 시작점에는 0%, 현재 시간 표시기 위치에는 100% 키프레임이 생겨요.

---

### [Add Text Animation (v1.0)](Add_Text_Animation.jsx)

선택한 텍스트 레이어에 텍스트 애니메이터를 사용한 애니메이션을 추가해요.

팝업에서 After Effects와 같은 `Based On` 기준을 고를 수 있어요.

- `Characters`
- `Characters Excluding Spaces`
- `Words`
- `Lines`

---

### [Add Value To Selected Keyframes (v1.0)](Add_Value_To_Selected_Keyframes.jsx)

선택한 모든 키프레임 값에 입력한 수치를 더해요. 현재는 1차원, 2차원, 3차원 기본 속성을 지원해요.

---

### [Calculate Difference Between Keyframe Values (v2.2)](Calculate_Difference_Between_Keyframe_Values.jsx)

두 키프레임 값의 차이를 계산해요.

> [!CAUTION]
> 현재는 1차원 속성만 지원해요.

---

### [Calculate Frames To Selected Keyframe (v2.1)](Calculate_Frames_To_Selected_Keyframe.jsx)

선택한 키프레임과 현재 시간 표시기 사이의 간격을 초가 아니라 프레임 수로 계산해서 알려줘요.

---

### [Fill In Keyframes (v1.0)](Fill_In_Keyframes.jsx)

속성을 키프레임으로 변환한 뒤 값이 겹치는 불필요한 키프레임을 지워요.

> [!WARNING]
> 여러 속성을 선택할 수는 있지만, 현재 구조에서는 `Convert Expression To Keyframes` 명령이 첫 번째로 처리 가능한 속성에만 적용돼요. 당분간 한 번에 속성 하나씩 사용하는 편이 안전해요.

---

### [Invert Selected Keyframes (v2.1)](Invert_Selected_Keyframes.jsx)

선택한 키프레임 값을 반전해요.

---

### [Keyframe Current Value From Expression (v1.1)](Keyframe_Current_Value_From_Expression.jsx)

선택한 각 속성에 현재 시간 표시기 위치의 키프레임을 추가해요. 표현식이 계산된 뒤의 값을 그대로 캡처하는 용도예요.

---

### [Keyframe Group Opacities (v1.0)](Keyframe_Group_Opacities.jsx)

선택한 셰이프 레이어 안의 모든 그룹 `Opacity` 속성에 현재 시간 표시기 위치의 키프레임을 추가해요.

Lottie용 타이핑 애니메이션을 `Text Animator`에서 `Shape Layer`로 바꿀 때는 보통 아래 순서로 사용해요.

1. `Layers/Create_Shapes_From_Text.jsx`
2. `Properties/Remove_Disabled_Strokes.jsx`
3. `Keyframes/Keyframe_Group_Opacities.jsx`

---

### [Make Hold Keyframes (v2.1)](Make_Hold_Keyframes.jsx)

선택한 키프레임을 홀드 키프레임으로 바꿔요.

---

### [Multiply Selected Keyframes (v2.2)](Multiply_Selected_Keyframes.jsx)

선택한 키프레임 값에 입력한 수치를 곱해요.

---

### [Posterize Keyframes (v2.2)](Posterize_Keyframes.jsx)

컴포지션에서 선택한 키프레임을 모두 2프레임 단위 타이밍에 맞춰요.

> [!CAUTION]
> 현재는 이징, 공간 보간, 시간 보간, 로빙 키프레임, 라벨 같은 부가 정보를 유지하지 않아요. 결과는 항상 리니어 키프레임이 돼요.

---

### [Remove Redundant Keyframes (v1.0)](Remove_Redundant_Keyframes.jsx)

선택한 속성에서 값이 겹치는 불필요한 키프레임을 지워요. `Convert Expression to Keyframes`를 실행한 뒤 키프레임 수를 줄일 때 특히 유용해요.

---

### [Round Selected Keyframe Values (v2.1)](Round_Selected_Keyframe_Values.jsx)

선택한 모든 키프레임 값을 가장 가까운 정수로 반올림해요. 현재는 1차원, 2차원, 3차원 기본 속성을 지원해요.

---

### [Set Spacial In Tangent (v1.0)](Set_Spacial_In_Tangent.jsx)

선택한 위치 키프레임의 공간 인 탠젠트를 현재 키프레임과 이전 키프레임 사이 거리의 50%로 설정해요. 자연스러운 마우스 커서 이동을 만들 때 유용해요.

---

### [Set Temporal Tangent To Midpoint (v2.2)](Set_Temporal_Tangent_To_Midpoint.jsx)

선택한 키프레임의 시간 이즈 값을 인접한 키프레임과의 중간값으로 설정해요. `In` 또는 `Out` 방향을 골라 적용할 수 있어요.
