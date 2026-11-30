# 🧰 유틸리티 스크립트

### [Alert Selected Layer Index (v1.0)](Alert_Selected_Layer_Index.jsx)

선택한 레이어의 인덱스 번호를 알림창으로 보여줘요.

---

### [Current Time Formatter (v1.0)](Current_Time_Formatter.jsx)

패널 위에 마우스를 올리면 현재 시간을 `타임코드`, `초`, `프레임`, `밀리초` 형식으로 계속 갱신해서 보여줘요.

---

### [Export Image Layers (v1.0)](Export_Image_Layers.jsx)

Export all image layers with scale over 100% to a text file on the desktop.
Automatically deduplicates by image path and stacks multiple scale instances.

---

### [Frame Navigator (v1.1)](Frame_Navigator.jsx)

현재 시간 표시기를 빠르게 움직여 타임라인을 탐색해요.

- 컴포지션 시작점·끝점으로 이동
- 작업 영역 시작점·끝점으로 이동

> [!TIP]
> 프레임 이동은 현재 애니메이션 간격에 맞춰 스냅돼요. 예를 들어 3프레임 단위로 작업 중이라면 현재 시간 표시기도 3프레임 간격으로 이동해요.

- `Alt`를 누르면 현재 위치에서 1프레임 이동
- `Shift`를 누르면 현재 위치에서 10프레임 이동

---

### [Milliseconds To Frames (v1.1)](Milliseconds_To_Frames.jsx)

밀리초를 프레임으로, 프레임을 밀리초로 간단히 환산해요.
