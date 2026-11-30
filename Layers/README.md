# 🥞 레이어 스크립트

### [Add 3D Break (v2.2)](Add_3D_Break.jsx)

선택한 레이어 바로 위에 조정 레이어를 추가해 After Effects의 3D 공간 연결을 끊어요. 레이어를 선택하지 않았다면 타임라인 맨 위에 추가돼요.

---

### [Add Comment To Selected Layers (v1.1)](Add_Comment_To_Selected_Layers.jsx)

선택한 모든 레이어에 코멘트를 추가하거나 기존 코멘트를 지워요.

---

### [Add Fill With Color Cycle (v2.3)](Add_Fill_With_Color_Cycle.jsx)

선택한 모든 레이어에 `Fill` 효과를 추가하고 색을 `빨강`, `초록`, `파랑`, `노랑`, `마젠타`, `시안` 순서로 돌려가며 지정해요.

---

### [Append To Layer Name (v1.0)](Append_To_Layer_Name.jsx)

선택한 모든 레이어 이름 앞에 원하는 텍스트를 붙여요.

---

### [Calculate Distance Between Layers (v2.3)](Calculate_Distance_Between_Layers.jsx)

레이어 두 개 사이의 거리를 계산해요.

거리 종류:
- `2D Distance`: 컴포지션 공간에서 보이는 거리
- `3D Distance`: 월드 공간에서의 실제 거리

계산 기준:
- `2D` 레이어 두 개는 `2D Distance`
- `3D` 레이어 두 개는 `3D Distance`
- `2D`와 `3D` 레이어 조합은 `3D Distance`

어떤 조합이든 `2D Distance`로 강제하려면 `Alt` 키를 누른 채 실행하세요.

---

### [Connect Two Layers With A Line (v1.1)](Connect_Two_Layers_With_A_Line.jsx)

레이어 두 개를 셰이프 레이어의 선으로 연결해요.

---

### [Convert SRT To Text Layers (v1.1)](Convert_SRT_To_Text_Layers.jsx)

SRT 파일을 선택하면 모든 자막을 After Effects `Text Layer`로 바꿔요. 스타일은 적용하지 않고 자막의 인·아웃 타이밍만 가져와요.

---

### [Create Shapes From Text (v1.1)](Create_Shapes_From_Text.jsx)

현재 컴포지션의 모든 텍스트 레이어를 `메뉴 > 레이어 > 만들기 > 텍스트에서 셰이프 만들기` 명령으로 셰이프 레이어로 바꿔요. 아래 조건은 자동으로 처리해요.

- 이름이 `DNU`(`Do Not Use`)로 시작하는 레이어는 건너뛰어요.
- 이미 변환된 레이어는 다시 처리하지 않아요.

> [!WARNING]
> `app.findMenuCommandId();`를 사용하므로 영어판 After Effects에서만 제대로 동작할 수 있어요.

---

### [Create Text Layers From File (v2.1)](Create_Text_Layers_From_File.jsx)

선택한 텍스트 파일의 각 줄을 현재 컴포지션의 개별 텍스트 레이어로 추가해요.

---

### [Duplicate Selected Layer (v2.1)](Duplicate_Selected_Layer.jsx)

`Cmd/Ctrl + D`처럼 선택한 레이어를 복제하되, 새 레이어를 원본 위가 아니라 바로 아래에 배치해요.

---

### [Extend All Layer Durations (v1.3)](Extend_All_Layer_Durations.jsx)

현재 프로젝트의 모든 컴포지션에서 모든 레이어 길이를 해당 컴포지션 전체 길이에 맞춰 늘려요.

---

### [Find Specific Effect (v2.2)](Find_Specific_Effect.jsx)

현재 프로젝트에서 지정한 효과가 사용된 위치를 전부 찾아요. 더 찾고 싶은 효과는 `MatchNames` 객체에 추가하면 돼요.

---

### [Get Selected Layer Duration (v1.0)](Get_Selected_Layer_Duration.jsx)

현재 선택한 레이어의 길이를 초 단위로 표시해요.

---

### [Hard Solo Layers (v2.1)](Hard_Solo_Layers.jsx)

선택한 레이어를 모두 비활성화해요.

---

### [Lock All Layers (v2.1)](Lock_All_Layers.jsx)

현재 프로젝트의 모든 컴포지션에 있는 모든 레이어를 잠가요.

---

### [Match Layers To Newton Layers (v1.0)](Match_Layers_To_Newton_Layers.jsx)

각 레이어의 위치 값을 복사한 뒤 이름이 맞는 Newton 레이어에 개별적으로 페어런팅해요.

---

### [Match Selected In Point To Below (v2.1)](Match_Selected_In_Point_To_Below.jsx)

선택한 각 레이어의 인 포인트를 바로 아래 레이어의 인 포인트에 맞춰요.

---

### [Match Selected Start Time To Below (v2.1)](Match_Selected_Start_Time_To_Below.jsx)

선택한 각 레이어의 시작 시간을 바로 아래 레이어의 시작 시간에 맞춰요.

---

### [Parent Closest Layers (v2.2)](Parent_Closest_Layers.jsx)

선택한 각 레이어를 컴포지션에서 가장 가까운 레이어에 페어런팅해요. 거리는 2D 공간 기준으로 계산하며, Motion Boutique의 Newton과 함께 쓸 때 유용해요.

---

### [Parent Opacity (v1.0)](Parent_Opacity.jsx)

레이어의 불투명도를 부모 레이어의 불투명도에 연결해요. 두 불투명도 속성을 따로 애니메이션할 수 있지만, 최종값은 둘 중 더 낮은 값이 사용돼요.

---

### [Parent Selected Layers To Layers Below (v2.1)](Parent_Selected_Layers_To_Layers_Below.jsx)

선택한 각 레이어를 바로 아래 레이어에 페어런팅해요.

---

### [Posterize Layer Start Time (v2.2)](Posterize_Layer_Start_Time.jsx)

컴포지션의 모든 레이어 시작 시간을 2프레임 단위 타이밍에 맞춰요.

---

### [Randomize Layer Start Time (v2.3)](Randomize_Layer_Start_Time.jsx)

선택한 모든 레이어의 시작 시간을 입력한 범위 안에서 무작위로 옮겨요.

---

### [Rename Puppet Pins For DuIK (v2.2)](Rename_Puppet_Pins_For_DuIK.jsx)

선택한 팔 퍼펫 핀의 이름을 DuIK 작업에 맞게 바꿔요. 다리 퍼펫 핀 이름을 바꾸려면 `Alt` 키를 누른 채 실행하세요.

---

### [Rename Selected Layers With Letters (v2.1)](Rename_Selected_Layers_With_Letters.jsx)

선택한 레이어 이름에 필요한 만큼 알파벳을 붙여서 순서대로 바꿔요.

---

### [Rename Selected Layers With Numbers (v2.3)](Rename_Selected_Layers_With_Numbers.jsx)

선택한 레이어 이름에 자릿수를 맞춘 번호를 붙여서 순서대로 바꿔요.

---

### [Rename Selected Layers With Text (v2.2)](Rename_Selected_Layers_With_Text.jsx)

입력한 텍스트의 각 글자와 글자 수를 기준으로 선택한 레이어 이름을 순서대로 바꿔요.

---

### [Rename Selected Matte Layers (v1.0)](Rename_Selected_Matte_Layers.jsx)

선택한 레이어 이름을 바로 아래 레이어와 같게 바꾸고 끝에 `Matte`를 붙여요.

> [!WARNING]
> 실제 트랙 매트 연결을 감지하지 않아요. 매트 레이어가 대상 레이어 바로 위에 있어야 했던 구형 트랙 매트 방식으로 타임라인이 구성됐다고 가정해요.

---

### [Replace Grid Rig Control (v1.0)](Replace_Grid_Rig_Control.jsx)

`Flex by Zack Lovatt`가 만든 `Grid Rig Control` Null 레이어를 셰이프 레이어로 바꿔요. 선택한 컨트롤이 기본값이고 키프레임이 없다고 가정해요.

---

### [Replace Text In Layer Name (v1.0)](Replace_Text_In_Layer_Name.jsx)

선택한 모든 레이어 이름에서 지정한 텍스트를 찾아 바꿔요. 정규식도 사용할 수 있어요.

---

### [Reset Layer Names (v1.0)](Reset_Layer_Names.jsx)

현재 컴포지션에 있는 모든 레이어 이름을 기본 이름으로 되돌려요.

---

### [Reset Selected Layer Labels (v1.0)](Reset_Selected_Layer_Labels.jsx)

선택한 모든 레이어의 라벨을 After Effects 환경설정에 지정된 기본값으로 되돌려요.

---

### [Set All Layer Labels To None (v2.1)](Set_All_Layer_Labels_To_None.jsx)

현재 컴포지션의 모든 레이어 라벨을 `None`, 즉 라벨 `0`으로 설정해요.

---

### [Set All Track Matte Labels (v2.2)](Set_All_Track_Matte_Labels.jsx)

활성 컴포지션의 모든 트랙 매트 레이어 라벨을 `16`으로 설정해요. 제작자 환경에서는 라벨 16이 검정 `#000000`이며 트랙 매트 전용으로 사용돼요.

---

### [Set To Average Position (v2.1)](Set_To_Average_Position.jsx)

마지막으로 선택한 레이어를 나머지 레이어의 평균 위치로 옮겨요. 첫 번째로 선택한 레이어를 옮기려면 `Alt` 키를 누른 채 실행하세요.

---

### [Set Track Matte To Above (v2.1)](Set_Track_Matte_To_Above.jsx)

선택한 모든 레이어의 트랙 매트를 바로 위 레이어로 지정해요.

사용 가능한 트랙 매트 종류:
- `TrackMatteType.ALPHA`
- `TrackMatteType.ALPHA_INVERTED`
- `TrackMatteType.LUMA`
- `TrackMatteType.LUMA_INVERTED`
- `TrackMatteType.NO_TRACK_MATTE`

---

### [Shift Layer Start Time (v2.1)](Shift_Layer_Start_Time.jsx)

선택한 레이어끼리의 상대적인 타이밍은 유지하면서 그룹 전체의 시작점을 현재 시간 표시기 위치로 옮겨요.

---

### [Stick Effect To Layer (v2.2)](Stick_Effect_To_Layer.jsx)

`CC Bend It`, `Gradient Ramp`처럼 위치 속성이 있는 효과가 레이어를 따라 제대로 움직이도록 보정해요.

---

### [Toggle Difference Blend Mode (v2.2)](Toggle_Difference_Blend_Mode.jsx)

선택한 레이어의 혼합 모드를 `Difference`로 바꿔요. `Normal`로 되돌리려면 `Alt` 키를 누른 채 실행하세요.

---

### [Toggle Puppet Pins As Guide Layers (v1.1)](Toggle_Puppet_Pins_As_Guide_Layers.jsx)

모든 DuIK Pin 레이어를 보이게 설정해요. 가이드 레이어로 바꾸려면 `Alt` 키를 누른 채 실행하세요.

---

### [Toggle Specific Effects (v2.5)](Toggle_Specific_Effects.jsx)

현재 프로젝트에서 지정한 효과를 모두 꺼요. 다시 켜려면 `Alt` 키를 누른 채 실행하세요. 대상 효과를 더 추가하려면 `MatchNames` 객체를 수정하면 돼요.

---

### [Unlock All Layers (v2.1)](Unlock_All_Layers.jsx)

현재 프로젝트의 모든 컴포지션에 있는 모든 레이어 잠금을 풀어요.

---

### [Zero Position (v2.1)](Zero_Position.jsx)

선택한 모든 레이어의 위치 값을 0으로 만들어요.
