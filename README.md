# DFT

**사이트 주소: <https://davidkmbaek.github.io/DFT/>**

밀도범함수이론(DFT) 기초와 VASP 계산을 공부하며 정리한 웹사이트입니다. Markdown으로 작성하고 [Zensical](https://zensical.org)로 빌드합니다.

## 로컬에서 보기 (Windows PowerShell)

```powershell
py -m venv .venv                                        # 처음 한 번만
.venv\Scripts\python -m pip install -r requirements.txt # 처음 한 번만
.venv\Scripts\zensical serve                            # http://localhost:8000
```

## 페이지 추가

1. `docs/` 아래에 `.md` 파일을 만든다.
2. `mkdocs.yml`의 `nav`에 추가한다. `nav`의 최상위 항목이 상단 툴바에 표시된다.

작성할 때 주의할 점:

- 중첩 목록은 **4칸**으로 들여쓴다. 2칸이면 중첩되지 않는다.
- 수식은 `$...$`(문장 안), `$$...$$`(별도 줄)로 쓴다. `$$` 수식의 앞뒤에는 빈 줄을 둔다.

## 배포

`main`에 push하면 GitHub Actions가 GitHub Pages로 배포한다. 처음 한 번은 저장소의 Settings → Pages → Source를 **GitHub Actions**로 설정해야 한다.
