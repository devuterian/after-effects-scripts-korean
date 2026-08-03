# 🎛️ 속성 스크립트

### [Add Additional Animation Control (v1.1)](Add_Additional_Animation_Control.jsx)

선택한 속성을 조절할 수 있는 애니메이션 컨트롤러를 레이어에 하나 더 추가해요.

---

### [Add Properties To Essential Graphics (v2.1)](Add_Properties_To_Essential_Graphics.jsx)

선택한 모든 속성을 Essential Graphics 패널에 추가해요. After Effects 기본 표현식 컨트롤 효과에 속한 속성은 속성명 대신 효과 이름을 사용해요.

지원하는 컨트롤:
- `Angle Control`
- `Checkbox Control`
- `Color Control`
- `Dropdown Menu Control`
- `Layer Control`
- `Point Control`
- `Slider Control`

---

### [Add Visibility Controller (v2.1)](Add_Visibility_Controller.jsx)

선택한 레이어의 불투명도를 조절해 표시 여부를 켜고 끄는 체크박스 컨트롤을 추가해요.

---

### [Build Dropdown Selector (v1.0)](Build_Dropdown_Selector.jsx)

새 컨트롤러 레이어와 `Dropdown Control`을 만들어요. 이 드롭다운으로 현재 컴포지션의 레이어 표시 여부를 하나씩 전환할 수 있고, 현재 컴포지션의 Essential Graphics 패널에도 자동으로 추가돼요.

---

### [Estimate Path Length (v1.0)](Estimate_Path_Length.jsx)

선택한 패스 길이를 추정하는 슬라이더 두 개를 레이어에 추가해요. `Path Samples` 값을 올리면 계산이 더 정확해지고, `Path Length` 슬라이더에서 추정 길이를 확인할 수 있어요.

---

### [Export Path Points (v2.1)](Export_Path_Points.jsx)

선택한 패스 속성의 포인트 좌표를 바탕화면의 텍스트 파일로 내보내요.

---

### [Expose Essential Properties (v2.2)](Expose_Essential_Properties.jsx)

중첩 컴포지션의 Essential Properties는 상위 컴포지션의 Essential Graphics 패널에 바로 추가할 수 없어요.

이 스크립트는 중간 표현식 컨트롤러를 만들어 해당 속성을 상위 컴포지션에 노출해요. 레이어를 선택하면 가능한 속성을 전부 추가하고, 속성을 직접 선택하면 선택한 것만 추가해요.

현재 `Dropdown Menu Control`은 지원하지 않아요.

---

### [Flip Path (v1.0)](Flip_Path.jsx)

`Shape` 또는 `Mask` 패스를 가로·세로 방향으로 뒤집어요. 정적인 패스와 키프레임이 있는 패스를 모두 지원해요.

---

### [Increase All Pin Sizes (v1.1)](Increase_All_Pin_Sizes.jsx)

현재 프로젝트에 있는 모든 DuIK Pin 레이어의 크기를 키워요.

---

### [Move Parametric Anchor Point (v1.3)](Move_Parametric_Anchor_Point.jsx)

파라메트릭 사각형이나 타원의 `Position` 속성을 선택한 뒤, 앵커 포인트를 옮기는 표현식을 적용해요. 도형 크기가 바뀌어도 지정한 모서리나 변에 고정된 것처럼 유지할 수 있어요.

팝업의 3×3 그리드에서 앵커 포인트를 붙일 위치를 고르세요.

---

### [Remove Disabled Strokes (v1.0)](Remove_Disabled_Strokes.jsx)

선택한 셰이프 레이어에서 비활성화된 모든 `Stroke` 속성을 제거해요.

Lottie용 타이핑 애니메이션을 `Text Animator`에서 `Shape Layer`로 바꿀 때는 보통 아래 순서로 사용해요.

1. `Layers/Create_Shapes_From_Text.jsx`
2. `Properties/Remove_Disabled_Strokes.jsx`
3. `Keyframes/Keyframe_Group_Opacities.jsx`

---

### [Rename Selected Properties (v1.0)](Rename_Selected_Properties.jsx)

선택한 속성 이름에 필요한 만큼 번호를 붙여서 순서대로 바꿔요.

---

### [Round Selected Property Values (v2.1)](Round_Selected_Property_Values.jsx)

선택한 모든 속성 값을 가장 가까운 정수로 반올림해요. 현재는 1차원, 2차원, 3차원 기본 속성을 지원해요.

---

### [Separate Size Dimensions (v1.2)](Separate_Size_Dimensions.jsx)

파라메트릭 사각형이나 타원의 크기를 X와 Y로 나눠 조절할 수 있도록 레이어에 `X Size`, `Y Size` 슬라이더를 추가해요.

---

### [Set New Color (v2.2)](Set_New_Color.jsx)

색상 속성을 선택한 뒤 원래 색, 혼합 모드, 불투명도를 기준으로 새 색을 계산해 적용해요. After Effects의 연산 순서를 그대로 따르며 아래 혼합 모드를 지원해요.

- `Multiply`
- `Screen`

---

### [Swap Property Values (v2.1)](Swap_Property_Values.jsx)

같은 속성 타입을 가진 두 속성의 값을 서로 바꿔요.

---

### [Swap Selected Property Dimensions (v2.2)](Swap_Selected_Property_Dimensions.jsx)

선택한 모든 속성의 차원 값을 서로 바꿔요. 예를 들어 사각형 셰이프의 X 크기와 Y 크기를 맞바꿀 수 있어요.

---

### [Toggle Puppet On Transparent (v1.0)](Toggle_Puppet_On_Transparent.jsx)

현재 프로젝트의 모든 `Puppet` 효과에서 `On Transparent` 옵션을 켜거나 꺼요. `Expansion`이 레이어의 가장자리 픽셀을 전부 잡지 못해 찌꺼기가 남는 상황을 줄일 수 있어요.

---

### [Toggle Puppet Pin Types (v2.2)](Toggle_Puppet_Pin_Types.jsx)

선택한 퍼펫 핀 타입을 `Position`과 `Advanced` 사이에서 전환해요.
