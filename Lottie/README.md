# 🪶 Lottie 스크립트

### [Convert Drop Shadows For Lottie (v1.1)](Convert_Drop_Shadows_For_Lottie.jsx)

Lottie가 지원한다고 안내하는 기능과 실제 웹 환경에서 구현되는 기능 사이에는 차이가 있을 수 있어요. `Drop Shadow`가 필요하지만 내보낸 Lottie에서 지원되지 않을 때는 `Gaussian Blur` 조합으로 비슷하게 만들 수 있어요.

이 스크립트는 `Drop Shadow` 효과가 들어 있는 선택 레이어를 분석해, 같은 모양을 내는 `Gaussian Blur` 기반 레이어를 만들어요.

> [!NOTE]
> `Drop Shadow` 효과의 Opacity 범위는 0~255인데 레이어 Opacity는 0~100이에요. After Effects 내부 값이 서로 다르므로 변환할 때 이를 보정해요.

레이어 이름이나 라벨처럼 제작자 취향이 반영된 부분도 있지만, 핵심 변환 과정은 특정 작업 방식에 최대한 묶이지 않게 구성돼 있어요.

> [!IMPORTANT]
> 여러 번 비교해 본 결과 `Drop Shadow`의 `Softness`를 `Gaussian Blur`의 `Blurriness`로 바꿀 때 `0.75`를 곱한 값이 가장 비슷하게 보였어요.

지원 범위는 [Lottie Supported Features](https://lottiefiles.com/supported-features)에서 확인할 수 있어요.

---

### [Prepare Layer Out Points For Lottie (v1.0)](Prepare_Layer_Out_Points_For_Lottie.jsx)

컴포지션 마지막 프레임까지 보이는 레이어의 `Out Point`를 끝에서 한 프레임 더 늘려요. Lottie로 내보낼 때 마지막 프레임이 빠지는 문제를 줄여줘요.
