// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    
    // 스크롤 애니메이션 효과
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들 관찰
    const animatedElements = document.querySelectorAll('.profile-section, .social-section, .info-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // 프로필 이미지 클릭 효과
    const profileImage = document.querySelector('.profile-image img');
    if (profileImage) {
        profileImage.addEventListener('click', function() {
            this.style.filter = this.style.filter === 'grayscale(0%)' ? 'grayscale(100%)' : 'grayscale(0%)';
        });
    }

    // 연락처 정보 클릭 시 복사 기능
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const value = this.querySelector('.value');
            if (value) {
                const textToCopy = value.textContent.replace(/\n/g, ' ').trim();
                
                // 클립보드에 복사
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // 시각적 피드백
                    const originalBg = this.style.backgroundColor;
                    this.style.backgroundColor = '#e8f4fd';
                    this.style.transition = 'background-color 0.3s ease';
                    
                    setTimeout(() => {
                        this.style.backgroundColor = originalBg;
                    }, 1000);
                    
                    // 토스트 메시지 표시
                    showToast(`${textToCopy}이(가) 클립보드에 복사되었습니다.`);
                }).catch(err => {
                    console.error('복사 실패:', err);
                    showToast('복사에 실패했습니다.');
                });
            }
        });
    });

    // 소셜미디어 링크 클릭 효과
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 클릭 애니메이션
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // 실제 링크로 이동 (예시)
            const platform = this.getAttribute('aria-label').toLowerCase();
            showToast(`${platform} 페이지로 이동합니다.`);
        });
    });

    // 안내 텍스트 편집 기능
    const instruction = document.querySelector('.instruction');
    if (instruction) {
        instruction.addEventListener('click', function() {
            const currentText = this.textContent;
            const newText = prompt('텍스트를 편집하세요:', currentText);
            
            if (newText !== null && newText !== currentText) {
                this.textContent = newText;
                showToast('텍스트가 업데이트되었습니다.');
            }
        });
        
        // 편집 가능함을 시각적으로 표시
        instruction.style.cursor = 'pointer';
        instruction.title = '클릭하여 텍스트 편집';
    }

    // 모바일 터치 효과
    if ('ontouchstart' in window) {
        const touchElements = document.querySelectorAll('.contact-item, .social-link, .profile-image img');
        touchElements.forEach(el => {
            el.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            el.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }

    // 윈도우 리사이즈 시 레이아웃 조정
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // 모바일/데스크톱 전환 시 애니메이션 재시작
            const isMobile = window.innerWidth <= 768;
            document.body.classList.toggle('mobile-view', isMobile);
        }, 250);
    });

    // 키보드 접근성 개선
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('contact-item') || 
                focusedElement.classList.contains('social-link')) {
                e.preventDefault();
                focusedElement.click();
            }
        }
    });

    // 다크모드 토글 버튼 생성
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #191970;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
        
        // 다크모드 상태 저장
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
    // 다크모드 상태 복원
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️';
    }
    
    document.body.appendChild(darkModeToggle);

    // 토스트 메시지 함수
    function showToast(message) {
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #191970;
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 14px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        `;
        
        document.body.appendChild(toast);
        
        // 애니메이션
        setTimeout(() => toast.style.opacity = '1', 100);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    }

    // 페이지 로드 완료 메시지
    setTimeout(() => {
        showToast('Myoungjin Park Board-certified Neurosurgeon 페이지가 로드되었습니다!');
    }, 1000);

    // 스크롤 시 헤더 효과 (선택사항)
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 스크롤 다운
            darkModeToggle.style.transform = 'translateY(-100px)';
        } else {
            // 스크롤 업
            darkModeToggle.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
});