# Linux 기초

VASP 계산은 대부분 Linux가 설치된 계산 서버에서 명령어를 입력해 진행한다.

이 페이지에서는 계산에 필요한 기본 용어와 명령어만 정리한다.

## 기본 용어

| 용어 | 설명 |
| --- | --- |
| **운영체제 (OS)** | 컴퓨터의 하드웨어를 관리하고 프로그램을 실행하는 기본 프로그램 (Windows, macOS, Linux) |
| **Linux** | 대부분의 계산 서버에서 사용하는 운영체제 |
| **서버 (Server)** | 여러 사람이 원격으로 접속해 사용하는 컴퓨터 |
| **노드 (Node)** | 서버를 이루는 컴퓨터 한 대. 접속하는 곳(login node)과 계산하는 곳(compute node)이 나뉜다. |
| **코어 (Core)** | 실제로 계산을 수행하는 CPU 안의 단위. 코어를 여러 개 쓰면 병렬 계산이 가능하다. |
| **터미널 (Terminal)** | 명령어를 입력하고 결과를 보는 창 |
| **셸 (Shell)** | 입력한 명령어를 해석해 실행하는 프로그램 (대표적으로 bash) |
| **SSH** | 다른 컴퓨터(서버)에 안전하게 원격 접속하는 방법 |

## 파일과 경로

| 용어 | 설명 |
| --- | --- |
| **파일 (File)** | 데이터를 저장하는 단위 (예: POSCAR, OUTCAR) |
| **디렉터리(=폴더) (Directory)** | 파일을 담는 곳 |
| **경로 (Path)** | 파일이나 디렉터리(=폴더)의 위치를 `/`로 구분해 나타낸 것 |
| **절대 경로** | 가장 위(`/`)부터 시작하는 전체 경로 (예: `/home/user/MgO`) |
| **상대 경로** | 현재 위치를 기준으로 한 경로 (예: `MgO/POSCAR`) |
| **홈 디렉터리(=폴더)** | 접속하면 처음 위치하는 개인 디렉터리(=폴더) |

경로에 쓰는 특수 기호

| 기호 | 의미 |
| --- | --- |
| `/` | 가장 위 디렉터리(=폴더) (root) |
| `~` | 홈 디렉터리(=폴더) |
| `.` | 현재 디렉터리(=폴더) |
| `..` | 한 단계 위 디렉터리(=폴더) |
| `*` | 아무 문자나 (예: `*.vasp`: `.vasp`로 끝나는 모든 파일) |

## 명령어 형식

```text
명령어  옵션  대상
ls      -l    MgO
```

**옵션**: `-`로 시작하며 명령어의 동작을 바꾼다.

**대상**: 명령어를 적용할 파일이나 디렉터리(=폴더)

## 기본 명령어

### 위치 확인과 이동

| 명령어 | 설명 | 예시 | 예시 해석 |
| --- | --- | --- | --- |
| `pwd` | 현재 위치 출력 | `pwd` | 지금 있는 디렉터리(=폴더)의 절대 경로 출력 |
| `ls` | 파일 목록 출력 (`-l`: 자세히, `-a`: 숨김 파일 포함) | `ls`<br>`ls -l` | 현재 디렉터리(=폴더)의 파일 목록 출력<br>현재 디렉터리(=폴더)의 파일 목록을 크기, 수정 시간과 함께 출력 |
| `cd` | 디렉터리(=폴더) 이동 | `cd MgO`<br>`cd ..`<br>`cd ~` | MgO 디렉터리(=폴더)로 이동<br>한 단계 위 디렉터리(=폴더)로 이동<br>홈 디렉터리(=폴더)로 이동 |

<p class="cmd-full"><code>pwd</code>: <b>p</b>rint <b>w</b>orking <b>d</b>irectory<br>
<code>ls</code>: <b>l</b>i<b>s</b>t<br>
<code>cd</code>: <b>c</b>hange <b>d</b>irectory</p>

### 파일과 디렉터리(=폴더) 관리

| 명령어 | 설명 | 예시 | 예시 해석 |
| --- | --- | --- | --- |
| `mkdir` | 디렉터리(=폴더) 생성 | `mkdir MgO` | MgO라는 디렉터리(=폴더) 생성 |
| `cp` | 복사 (`-r`: 디렉터리(=폴더) 복사) | `cp CONTCAR POSCAR` | CONTCAR를 POSCAR라는 이름으로 복사 |
| `mv` | 이동 또는 이름 변경 | `mv OUTCAR OUTCAR_old` | OUTCAR의 이름을 OUTCAR_old로 변경 |
| `rm` | 삭제 (`-r`: 디렉터리(=폴더) 삭제) | `rm WAVECAR` | WAVECAR 삭제 |

<p class="cmd-full"><code>mkdir</code>: <b>m</b>a<b>k</b>e <b>dir</b>ectory<br>
<code>cp</code>: <b>c</b>o<b>p</b>y<br>
<code>mv</code>: <b>m</b>o<b>v</b>e<br>
<code>rm</code>: <b>r</b>e<b>m</b>ove</p>

!!! warning "주의"

    `rm`으로 삭제한 파일은 휴지통 없이 바로 사라지며 되돌릴 수 없다.

### 파일 내용 보기

| 명령어 | 설명 | 예시 | 예시 해석 |
| --- | --- | --- | --- |
| `cat` | 파일 전체 출력 | `cat INCAR` | INCAR의 내용 전체 출력 |
| `head` | 앞부분 출력 (`-n`: 줄 수) | `head POSCAR`<br>`head -n 5 POSCAR` | POSCAR의 처음 10줄 출력 (기본값)<br>POSCAR의 처음 5줄 출력 |
| `tail` | 뒷부분 출력 (`-n`: 줄 수, `-f`: 추가되는 내용 계속 보기) | `tail OSZICAR`<br>`tail -f OSZICAR` | OSZICAR의 마지막 10줄 출력 (기본값)<br>OSZICAR에 새로 추가되는 내용을 계속 출력 (`Ctrl` + `C`: 중단) |
| `grep` | 특정 단어가 있는 줄만 출력 | `grep "TOTEN" OUTCAR` | OUTCAR에서 TOTEN이라는 문구가 있는 줄을 모두 찾아 출력 |

<p class="cmd-full"><code>cat</code>: con<b>cat</b>enate (이어 붙이다)<br>
<code>grep</code>: <b>g</b>lobal <b>r</b>egular <b>e</b>xpression <b>p</b>rint</p>

### 파일 편집

| 명령어 | 설명 | 예시 | 예시 해석 |
| --- | --- | --- | --- |
| `vi` / `vim` | 터미널에서 쓰는 텍스트 편집기 | `vi INCAR` | INCAR를 vi로 열어 편집 |
| `nano` | 사용법이 간단한 텍스트 편집기 | `nano INCAR` | INCAR를 nano로 열어 편집 |

<p class="cmd-full"><code>vi</code>: <b>vi</b>sual<br>
<code>vim</code>: <b>v</b>i <b>im</b>proved</p>

vi 기본 사용법: `i` 입력 모드 → `Esc` 명령 모드 → `:wq` 저장 후 종료, `:q!` 저장하지 않고 종료

## 편리한 기능

| 기능 | 설명 | 예시 | 예시 해석 |
| --- | --- | --- | --- |
| `Tab` | 파일 이름이나 명령어 자동 완성 | | |
| `↑` / `↓` | 이전에 입력한 명령어 불러오기 | `↑`<br>`↓` | 바로 전에 입력한 명령어 불러오기 (누를 때마다 한 단계씩 더 이전 명령어)<br>`↑`로 거슬러 올라간 상태에서 한 단계씩 더 최근 명령어로 돌아오기 |
| `Ctrl` + `C` | 실행 중인 명령어 중단 | | |
| `>` | 출력 결과를 파일로 저장 | `grep "TOTEN" OUTCAR > energy.txt` | OUTCAR에서 TOTEN이라는 문구가 있는 줄을 찾아 화면 대신 energy.txt에 저장 |
| <code>&#124;</code> | 앞 명령어의 결과를 뒤 명령어로 전달 | <code>grep "TOTEN" OUTCAR &#124; tail -n 1</code> | OUTCAR에서 TOTEN이라는 문구가 있는 줄을 찾은 뒤, 그중 마지막 한 줄만 출력 |

