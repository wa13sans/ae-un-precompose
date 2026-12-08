# Un Precompose for After Effects

**프리컴프 안에 넣었던 레이어, 버튼 한 번으로 다시 꺼내세요.**

![Version](https://img.shields.io/badge/version-1.0.0--beta.2-orange)
![After Effects](https://img.shields.io/badge/After_Effects-2024%2B-9999FF)
![ExtendScript](https://img.shields.io/badge/format-.jsx-yellow)
![License](https://img.shields.io/badge/license-Free_Use_%2F_No_Sale_or_Modification-blue)

After Effects에서 선택한 프리컴프의 내부 레이어를 현재 컴포지션으로 펼치는 무료 JSX 스크립트입니다. 한국어·영어 전환과 도킹 가능한 패널을 제공합니다.

> **1.0.0 Beta 2 · 사전 배포판**
>
> AE 2024(24.0) 이상을 대상으로 작성했습니다. 코드 구문 및 모의 동작 검사는 통과했지만 실제 AE에서의 렌더링·UI·Undo 검증은 아직 완료되지 않았습니다. 처음에는 프로젝트 사본에서 결과를 확인해주세요.

## 다운로드

**[Un_Precompose.jsx 다운로드](https://raw.githubusercontent.com/wa13sans/ae-un-precompose/main/Un_Precompose.jsx)**

`Un_Precompose.jsx` 파일 하나로 실행할 수 있습니다. 패널 상단에서 `English` 또는 `한국어`를 선택하면 다음 실행에도 설정이 유지됩니다.

## 사용 방법

1. After Effects에서 **File > Scripts > Run Script File…**을 선택합니다.
2. 다운로드한 **Un_Precompose.jsx**를 엽니다.
3. 작업 중인 컴포지션의 **Timeline에서 프리컴프 레이어를 선택**합니다.
4. 패널의 **프리컴프 해제** 또는 **Un Precompose** 버튼을 누릅니다.

선택한 프리컴프 레이어가 제거되고 내부 레이어가 나옵니다. Project 패널의 원본 컴포지션은 보관됩니다. 여러 프리컴프를 선택해 한 번에 실행할 수 있으며, 중첩된 프리컴프는 한 단계씩 펼칩니다.

**되돌리기:** Windows `Ctrl+Z` / macOS `Cmd+Z`.

### 제어용 Null은 왜 생기나요?

프리컴프에 2D 변형, 애니메이션 또는 부모·자식 연결이 있으면 `[UnPrecompose CTRL]` Null로 이어 줍니다. 기본 변형 상태에서 부모·자식 연결이 없다면 내부 레이어만 펼칩니다.

### 패널로 설치하기

JSX를 해당 AE 버전의 `Scripts/ScriptUI Panels` 폴더에 복사하고 AE를 다시 시작한 뒤 **Window > Un_Precompose.jsx**로 엽니다.

| OS | 설치 폴더 예시 |
| --- | --- |
| Windows | `C:\Program Files\Adobe\Adobe After Effects 2024\Support Files\Scripts\ScriptUI Panels` |
| macOS | `/Applications/Adobe After Effects 2024/Scripts/ScriptUI Panels` |

버전명은 실제 설치 버전에 맞춥니다. 외부 플러그인이나 파일·네트워크 접근 권한 설정은 필요하지 않습니다.

## 주요 기능

- 내부 레이어와 레이어 순서 복원.
- 내부 키프레임을 타이밍과 함께 복구하고, 외부 2D Transform 키프레임은 필요한 경우 제어용 Null로 이전.
- 내부 레이어가 하나이고 기본 불투명도를 유지하는 경우 외부 Opacity 값 및 키프레임 이전.
- 프리컴프의 시작 시간에 맞춘 내부 타이밍 이동 및 In/Out 트리밍.
- 내부 Parent / Track Matte 연결 복원.
- 내부 Layer Control 등 레이어 인덱스 참조 재연결.
- 여러 프리컴프 선택 지원 및 한 번의 실행 취소.
- 지원하지 않는 구조는 이유를 표시하고 건너뛰기.
- 복사 실패 시 생성한 레이어를 정리하고 해당 원본 프리컴프 유지.

## 베타 지원 범위

**일반적인 2D 프리컴프, 외부 Time Stretch 100% 기준입니다.**

| 구조 | 처리 |
| --- | --- |
| 내부 2D 도형·텍스트·영상, 내부 이펙트·마스크 | 레이어 복사 |
| 외부 Position / Scale / Rotation / Anchor Point | 제어용 Null로 이전 |
| 내부 Parent / Track Matte | 다시 연결 |
| 외부 Time Remapping / 변경된 Time Stretch | 건너뜀 |
| 3D / Camera / Light / 외부 Collapse Transformations | 건너뜀 |
| 외부 Effect / Mask / Layer Style / Track Matte | 건너뜀 |
| 외부 Opacity 애니메이션 또는 100% 이외의 값 | 기본 불투명도의 일반 2D 레이어 하나에 이전 |
| 외부 Essential Properties / Expression / Auto-Orient | 건너뜀 |
| 내부 Expression / Adjustment / 비기본 합성 모드 / FPS 차이 | 결과가 달라질 수 있음을 안내 |

프리컴프의 합성 경계가 없어지므로 화면 밖 내용의 잘림, Guide Layer, Motion Blur, 샘플링, 컴포지션별 렌더링 설정은 동일하게 재현되지 않을 수 있습니다. 원래 프리컴프를 만들 때 선택한 레이어가 타임라인에 흩어져 있었다면, 복구한 레이어는 현재 프리컴프 자리에 연속으로 놓입니다. 내부 Expression의 `thisComp`, `time`, `index`, 이름 참조는 자동 변환하지 않습니다. 외부에서 제거되는 프리컴프를 참조하던 Expression·이펙트도 수동 조정이 필요할 수 있습니다.

상세 조건과 확인 순서는 **[사용설명서](사용설명서.md)**를 참고해주세요. 이후 AE 버전의 호환성은 실제 테스트를 통해 확인해야 합니다.

## English quick start

Requires After Effects 24.0 or later. Download `Un_Precompose.jsx` above, then open **File > Scripts > Run Script File** and load the file. Choose **English** in the panel, select one or more precomp layers in the Timeline, then click **Un Precompose**. The layers and their keyframes return to the parent timeline one level at a time. To dock the panel, copy the JSX into `Scripts/ScriptUI Panels`, restart After Effects, and open it from **Window**.

Beta 2 supports standard 2D precomps at 100% outer stretch. A control null preserves external 2D transforms or parenting when needed. Outer time remapping, 3D, masks and effects on the wrapper are skipped. Group opacity can only be transferred to one eligible inner layer. Undo with Ctrl+Z or Cmd+Z.

## 무료 사용 조건

스크립트는 개인·교육·상업 프로젝트에서 무료로 사용할 수 있습니다.

| 사용 예시 | 허용 여부 |
| --- | --- |
| 개인 작업, 공부, 회사·외주 작업에서 사용 | 허용 |
| 이 도구로 만든 영상·모션그래픽 납품 및 판매 | 허용 |
| 저작권 표시와 라이선스 전문이 포함된 원본을 무료로 재배포 | 허용 |
| 스크립트 판매, 유료 배포 또는 유료 번들·구독·강의에 포함 | 금지 |
| 허락 없이 코드·이름·UI 수정, 포팅 또는 변형본 제작·배포 | 금지 |

저작권은 wa13sans에게 있습니다. 개인용 수정에도 같은 조건이 적용됩니다. 전문은 [LICENSE](LICENSE)와 JSX 파일 상단에서 확인할 수 있습니다.

**English:** The script is free to use for personal and commercial projects. You may share unchanged copies with the copyright and license intact. The license prohibits paid distribution and requires prior written permission for modifications and derivative versions. Selling videos and other work made with the script is allowed.

## 버그 제보

[Issues](https://github.com/wa13sans/ae-un-precompose/issues)에 다음 내용을 남겨주세요.

- AE의 정확한 버전과 OS.
- 재현 순서, 예상 결과, 실제 결과.
- Expression / Track Matte / 3D / Time Remapping 사용 여부.
- 가능하다면 민감한 자료를 제거한 최소 예제와 오류 메시지.

## 개발 및 검증

실행에는 Node.js가 필요하지 않습니다. 개발용 모의 검사는 `node test_unprecompose.js`로 실행합니다. 이 검사는 Adobe 호스트나 영상 렌더링을 대신하지 않습니다.

변경 내역: [CHANGELOG](CHANGELOG.md).

## 참고

- [Adobe: Scripts in After Effects](https://helpx.adobe.com/uk/after-effects/desktop/automate-in-after-effects/automate-animation/scripts.html)
- [After Effects Scripting Guide](https://ae-scripting.docsforadobe.dev/)

Maintained by **[wa13sans](https://github.com/wa13sans)**. Adobe 및 다른 유료 Un-PreCompose 제품과 무관한 독립 스크립트입니다.
