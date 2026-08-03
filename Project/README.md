# 🗄️ 프로젝트 스크립트

### [Add Folder To Render Queue (v1.0)](Add_Folder_To_Render_Queue.jsx)

프로젝트 패널에서 폴더 하나를 선택하고 실행하면, 그 안의 하위 폴더까지 검색해 모든 컴포지션을 렌더 큐에 추가해요.

---

### [Add Labeled Items To Render Queue (v1.0)](Add_Labeled_Items_To_Render_Queue.jsx)

지정한 라벨이 붙은 모든 컴포지션을 렌더 큐에 추가해요.

---

### [Add Selected Compositions To Render Queue (v1.0)](Add_Selected_Compositions_To_Render_Queue.jsx)

선택한 컴포지션을 렌더 큐에 추가해요. 기본 출력 모듈은 `H.264 MP4`를 사용하지만, 컴포지션 이름에 `_TEXT_`가 들어 있으면 `Apple ProRes 4444 + Alpha`를 사용해요.

> [!CAUTION]
> 특정 작업 환경에 맞춰 만든 스크립트예요. After Effects에 두 출력 모듈 템플릿이 모두 등록되어 있어야 해요.

---

### [Add Selection To New Folder (v1.0)](Add_Selection_To_New_Folder.jsx)

프로젝트 패널에서 선택한 모든 항목을 새 폴더에 넣어요.

---

### [Clean Render Queue (v2.1)](Clean_Render_Queue.jsx)

렌더 큐의 항목을 정리해요.

---

### [Clean Selected Folder (v2.2)](Clean_Selected_Folder.jsx)

선택한 프로젝트 폴더 안에서 사용되지 않는 항목을 제거해요.

---

### [Clean Up Overlord Folder (v1.2)](Clean_Up_Overlord_Folder.jsx)

Overlord 소스 폴더에서 현재 프로젝트에 임포트되지 않은 파일을 정리해요. 프로젝트 패널의 폴더와 실제 파일 시스템의 폴더는 자동으로 찾아요.

파일을 완전히 삭제하지 않고 바탕화면의 `Deleted` 폴더로 옮겨요.

---

### [Export Text To File (v1.0)](Export_Text_To_File.jsx)

선택한 모든 텍스트 레이어의 내용을 바탕화면의 `export.txt` 파일 하나로 내보내요.

---

### [Manually Render PNG Sequence (v1.1)](Manually_Render_PNG_Sequence.jsx)

렌더 큐에서 계속 문제가 생기는데 원인을 확인할 시간이 없을 때 임시로 만든 수동 PNG 시퀀스 렌더 스크립트예요.

먼저 `Work Area`를 지정한 뒤 실행하고, PNG 시퀀스를 저장할 폴더를 선택하면 돼요.

> [!CAUTION]
> 평소 렌더링에는 권장하지 않아요. `saveFrameToPng()`는 공식 문서에 없는 함수라서 이후 버전에서 사라지거나 동작이 바뀔 수 있어요. 출력 품질도 렌더 큐를 사용하는 것보다 떨어져요.

---

### [Merge Imported Selected Items (v2.2)](Merge_Imported_Selected_Items.jsx)

임포트된 선택 항목을 이름이 같은 기존 폴더에 합쳐요.

---

### [Remove All Proxies (v2.1)](Remove_All_Proxies.jsx)

현재 프로젝트에 설정된 모든 프록시를 제거해요.

---

### [Rename Selected Layer Source (v2.1)](Rename_Selected_Layer_Source.jsx)

현재 선택한 레이어의 소스 이름을 바꿔요.

---

### [Rename Selected Project Items (v2.3)](Rename_Selected_Project_Items.jsx)

선택한 프로젝트 항목 이름에 자릿수를 맞춘 번호를 붙여서 순서대로 바꿔요.

---

### [Rename Source To Layer Name (v2.1)](Rename_Source_To_Layer_Name.jsx)

선택한 프로젝트 항목의 이름을 그 항목을 사용하는 레이어 이름과 같게 바꿔요.

---

### [Replace Text In Project Item Name (v2.3)](Replace_Text_In_Project_Item_Name.jsx)

선택한 모든 프로젝트 항목 이름에서 지정한 텍스트를 찾아 바꿔요. 정규식도 사용할 수 있어요.

---

### [Reset Imported Item Names (v1.0)](Reset_Imported_Item_Names.jsx)

프로젝트 패널에서 선택한 임포트 항목의 이름을 원본 파일명으로 되돌려요.

운영체제에서 파일명을 바꾼 뒤 After Effects에서 다시 연결했는데 프로젝트 패널 이름이 갱신되지 않을 때 유용해요.

---

### [Set All Item Labels To None (v2.1)](Set_All_Item_Labels_To_None.jsx)

현재 프로젝트의 모든 항목 라벨을 `None`, 즉 라벨 `0`으로 설정해요.

---

### [Set Proxies From Folder (v2.3)](Set_Proxies_From_Folder.jsx)

지정한 폴더의 파일을 사용해 프로젝트 안의 모든 컴포지션에 프록시를 설정해요.

---

### [Toggle Preserve Nested Frame Rate (v1.0)](Toggle_Preserve_Nested_Frame_Rate.jsx)

현재 프로젝트의 모든 컴포지션에서 중첩 프레임레이트 유지를 켜요. 컴포지션 설정의 `고급(Advanced)` 탭에 있는 `중첩 또는 렌더 큐에서 프레임레이트 유지(Preserve frame rate when nested or in render queue)` 옵션과 같은 값이에요. 끄려면 `Alt` 키를 누른 채 실행하세요.

---

### [Toggle Timecode And Start Frames (v1.2)](Toggle_Timecode_And_Start_Frames.jsx)

타임코드와 컴포지션 시작 프레임을 아래 두 설정 사이에서 전환해요.

- 타임코드는 `0:00:00:00`, 컴포지션 프레임은 `0`에서 시작
- 타임코드는 `0:00:00:00`, 컴포지션 프레임은 `1`에서 시작
