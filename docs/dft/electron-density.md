# DFT: wave function 대신 electron density를 물리량으로 사용

- **Electron density**: 전자 N개에 대한 정보가 모두 담김 (3N 차원 → 3차원)

    $$n(r)=N\int\cdots\int\left|\varphi(r,r_2,\dots,r_N)\right|^2\,dr_2\cdots dr_N$$

    - $\varphi^{\ast}(r_1,\dots,r_N)\,\varphi(r_1,\dots,r_N)$ 은 전자 N개가 각각 $r_1,\dots,r_N$ 에 있을 확률 밀도이다. 이를 전자 하나의 위치만 남기고 적분한 뒤 N을 곱하면 위치 $r$ 에서의 전자 밀도가 된다. (spin 좌표는 생략)

- **Hartree product**: 전자들이 독립적으로 orbital에 들어있다고 가정하고 전체 파동함수를 단순히 곱으로 표현한 근사

    $$\varphi(r_1,r_2,\dots,r_N)=\varphi_1(r_1)\ast\varphi_2(r_2)\ast\cdots\ast\varphi_N(r_N)$$

    $$\therefore\ n(r)=2\sum_i \varphi_i^{\ast}(r)\,\varphi_i(r)\quad (i:\ orbital)$$

    - 2를 곱해주는 이유: 하나의 오비탈에 spin 방향이 다른 전자 2개 존재하는 것을 반영
