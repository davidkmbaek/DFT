# VASP

VASP(Vienna Ab initio Simulation Package)는 원자 규모의 재료 모델링을 위한 컴퓨터 프로그램으로 전자 구조 및 양자 역학적 분자 역학 등의 계산이 가능하다.

제 1원리 (Ab initio): 다른 경험적 수량을 사용하지 않은 계산

VASP는 밀도 함수 이론(DFT)을 이용하여 many-body Schrödinger equation의 근사 해를 계산하여 Kohn-Sham 방정식을 해결한다.

VASP를 이용하여 물질의 volume relaxation, density of states, band structure 계산 등을 수행 가능하다.

## 입력 파일

| 파일 | 용도 |
| --- | --- |
| **POSCAR** | 계산할 구조 (격자와 원자 위치) |
| **INCAR** | 계산 방법과 조건 |
| **KPOINTS** | 전자 상태를 얼마나 촘촘하게 나누어 계산할지 |
| **POTCAR** | 계산에 사용할 원소별 데이터 |

!!! warning "주의"

    아래 예시는 MgO의 구조 최적화 계산에 사용하는 파일이며, `←` 뒤의 설명은 실제 파일에는 적지 않는다.

## POSCAR

**용도**: 계산할 물질의 격자와 원자 위치를 정한다.

```text
MgO                    ← 설명 (자유롭게 작성)
1.0                    ← 격자에 곱하는 배율
4.21  0.00  0.00       ← 격자 벡터 a (Å)
0.00  4.21  0.00       ← 격자 벡터 b
0.00  0.00  4.21       ← 격자 벡터 c
Mg O                   ← 원소 이름
4 4                    ← 원소별 원자 개수
Direct                 ← 좌표 방식 (Direct: 격자 벡터에 대한 비율, Cartesian: 실제 거리)
0.0  0.0  0.0          ← 여기부터 Mg 4개의 위치
0.5  0.5  0.0
0.5  0.0  0.5
0.0  0.5  0.5
0.5  0.0  0.0          ← 여기부터 O 4개의 위치
0.0  0.5  0.0
0.0  0.0  0.5
0.5  0.5  0.5
```

위 POSCAR가 나타내는 구조 (주황색: Mg, 빨간색: O)

<div class="structure-viewer" data-poscar="../structures/mgo.vasp" markdown>

![MgO conventional cell의 구조 그림](images/mgo-poscar-vesta.png){ width="560" }

</div>

## INCAR

**용도**: 계산의 종류, 정확도, 종료 조건을 정한다.

`태그 = 값` 형식으로 적으며, 적지 않은 태그에는 기본값이 사용된다. `#` 뒤는 주석이다.

```text
ENCUT  = 530           # 사용할 plane wave의 최대 에너지 (eV)
EDIFF  = 1E-6          # 전자 계산의 수렴 기준 (eV)
ISMEAR = 0             # 전자 점유를 처리하는 방식 (0: Gaussian)
SIGMA  = 0.05          # 전자 점유를 퍼뜨리는 폭 (eV)
IBRION = 2             # 원자를 움직이는 방식 (2: 구조 최적화)
ISIF   = 3             # 최적화할 대상 (2: 원자 위치, 3: 원자 위치와 격자)
NSW    = 50            # 원자를 움직이는 최대 횟수
EDIFFG = -0.01         # 구조 최적화의 수렴 기준 (음수: 힘 기준, eV/Å)
```

## KPOINTS

!!! definition "정의: k-point"

    결정 속 전자는 파동처럼 퍼져 있어 파장과 방향에 따라 상태가 달라지는데, 그중 계산에 사용할 대표로 고른 지점이 k-point이다.

**용도**: k-point의 개수와 배치를 정한다. 촘촘할수록 정확하지만 계산이 오래 걸린다.

```text
Automatic mesh         ← 설명 (자유롭게 작성)
0                      ← k-point 개수 (0: 아래 설정에 따라 자동 생성)
Gamma                  ← 배치 방식 (Gamma 또는 Monkhorst-Pack)
6 6 6                  ← 각 방향으로 나누는 개수
0 0 0                  ← 전체를 옮기는 정도 (0: 옮기지 않음)
```

## POTCAR

!!! definition "정의: Pseudopotential"

    결합에 거의 참여하지 않는 안쪽 전자와 원자핵의 영향을 하나로 합쳐 단순하게 나타낸 것으로, 바깥쪽 전자만 직접 계산하면 되어 계산이 빨라진다.

**용도**: 계산에 사용할 pseudopotential을 원소별로 제공한다.

직접 작성하지 않고, VASP에서 제공하는 원소별 파일을 POSCAR의 원소 순서대로 이어 붙여 만든다.

아래는 O의 POTCAR에서 주요 항목만 고른 것이다.

```text
TITEL  = PAW_PBE O 08Apr2002   ← pseudopotential의 이름
LEXCH  = PE                    ← 만들 때 사용한 functional (PE: PBE)
ZVAL   = 6.000                 ← 직접 계산하는 전자 수
ENMAX  = 400.000               ← 권장하는 ENCUT 값 (eV)
```

## 출력 파일

계산을 실행하면 같은 폴더에 자동으로 생성된다.

| 파일 | 내용 |
| --- | --- |
| **OUTCAR** | 계산 과정과 결과 전체 (에너지, 힘, 계산 시간 등) |
| **OSZICAR** | 단계별 에너지와 수렴 과정 요약 |
| **CONTCAR** | 계산이 끝난 후의 구조 (POSCAR와 같은 형식) |
| **XDATCAR** | 원자가 움직인 과정 (단계별 구조) |
| **CHGCAR** | 전자 밀도 |
| **WAVECAR** | 파동함수 |
| **DOSCAR** | Density of states |
| **EIGENVAL** | 각 k-point에서의 전자 에너지 준위 (band structure에 사용) |
| **vasprun.xml** | 계산 결과 전체를 분석 프로그램이 읽기 쉽게 저장한 파일 |
