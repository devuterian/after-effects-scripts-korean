# 🚀 렌더 스크립트

### [Add Commented Items To Render Queue (v1.0)](Add_Commented_Items_To_Render_Queue.jsx)

렌더 큐에 추가할 수 있는 컴포지션을 모두 추가해요. 코멘트가 `render%%template` 형식인 컴포지션이 대상이에요.

> [!CAUTION]
> 지정한 렌더 템플릿이 프로젝트 안에 있어야 해요. 이 스크립트는 기본적으로 Apple ProRes 422 HQ나 Apple ProRes 4444 + Alpha를 쓴다고 가정해요. 오류 검사가 없어서 템플릿이 없으면 안내 없이 오류로 중단돼요.

컴포지션을 추가하고 템플릿을 적용하면, 클라이언트 요청에 맞춰 최종 파일 이름의 하이픈(`-`)을 밑줄(`_`)로 바꿔요.

---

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

### [Add Time Spans To Render Queue (v1.0)](Add_Time_Spans_To_Render_Queue.jsx)

활성 컴포지션의 마커를 기준으로 구간별 렌더 큐 항목을 추가해요. 마커와 마커 사이 구간마다 렌더 항목을 따로 만들고, 출력 파일 이름에는 마커 코멘트를 붙여요.

> [!CAUTION]
> 아주 특정한 작업 환경에 맞춰 만든 스크립트라서, After Effects 프로젝트에 특정 출력 모듈 템플릿이 있어야 해요. 필요하면 직접 고쳐서 쓰세요.

---

### [Clean Render Queue (v2.1)](Clean_Render_Queue.jsx)

렌더 큐의 항목을 정리해요.

---

### [Manually Render PNG Sequence (v1.1)](Manually_Render_PNG_Sequence.jsx)

렌더 큐에서 계속 문제가 생기는데 원인을 확인할 시간이 없을 때 임시로 만든 수동 PNG 시퀀스 렌더 스크립트예요.

먼저 `Work Area`를 지정한 뒤 실행하고, PNG 시퀀스를 저장할 폴더를 선택하면 돼요.

> [!CAUTION]
> 평소 렌더링에는 권장하지 않아요. `saveFrameToPng()`는 공식 문서에 없는 함수라서 이후 버전에서 사라지거나 동작이 바뀔 수 있어요. 출력 품질도 렌더 큐를 사용하는 것보다 떨어져요.

