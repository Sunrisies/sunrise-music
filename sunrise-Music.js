// 创建音乐播放器的JavaScript代码
document.addEventListener('DOMContentLoaded', async function () {
    // 歌曲数据
    const songs = await (await fetch('./list.json')).json()

    // 创建音乐按钮
    const musicButton = document.createElement('div');
    musicButton.id = 'music-button';
    musicButton.innerHTML = '🎵';
    musicButton.draggable = true;
    document.body.appendChild(musicButton);

    // 创建音乐播放器容器
    const musicPlayer = document.createElement('div');
    musicPlayer.className = 'music-player-container';
    musicPlayer.id = 'music-player';
    musicPlayer.style.display = 'none';
    document.body.appendChild(musicPlayer);

    // 创建播放器内部结构
    const playerContent = document.createElement('div');
    playerContent.className = 'sunrise-insideSong';
    musicPlayer.appendChild(playerContent);

    // 创建专辑封面容器
    const albumContainer = document.createElement('div');
    albumContainer.className = 'album-art-container';
    playerContent.appendChild(albumContainer);

    // 创建专辑封面图片
    const albumArt = document.createElement('img');
    albumArt.src = songs[0].cover;
    albumArt.alt = '专辑封面';
    albumArt.className = 'sunrise-musicPicture';
    albumContainer.appendChild(albumArt);

    // 创建专辑封面遮罩
    const albumOverlay = document.createElement('div');
    albumOverlay.className = 'album-art-overlay';
    albumOverlay.innerHTML = '<i class="fas fa-music"></i>';
    albumContainer.appendChild(albumOverlay);

    // 创建歌曲信息容器
    const songInfo = document.createElement('div');
    songInfo.className = 'song-info';
    playerContent.appendChild(songInfo);

    // 创建歌曲标题
    const songTitle = document.createElement('div');
    songTitle.className = 'song-title';
    songTitle.textContent = songs[0].title;
    songInfo.appendChild(songTitle);

    // 创建歌手信息
    const songArtist = document.createElement('div');
    songArtist.className = 'song-artist';
    songArtist.textContent = songs[0].artist;
    songInfo.appendChild(songArtist);

    // 创建播放控制按钮容器
    const playerControl = document.createElement('div');
    playerControl.className = 'sunrise-playerControl';
    songInfo.appendChild(playerControl);

    // 创建上一首按钮
    const previousBtn = document.createElement('button');
    previousBtn.className = 'control-btn previous-btn';
    previousBtn.innerHTML = '<i class="fas fa-step-backward"></i>';
    playerControl.appendChild(previousBtn);

    // 创建播放/暂停按钮
    const playPauseBtn = document.createElement('button');
    playPauseBtn.className = 'control-btn play-pause-btn';
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    playerControl.appendChild(playPauseBtn);

    // 创建下一首按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'control-btn next-btn';
    nextBtn.innerHTML = '<i class="fas fa-step-forward"></i>';
    playerControl.appendChild(nextBtn);

    // 创建进度条容器
    const progressContainer = document.createElement('div');
    progressContainer.className = 'player-controls flex';
    songInfo.appendChild(progressContainer);

    // 创建进度信息
    const progressInfo = document.createElement('div');
    progressInfo.className = 'progress-container';
    progressContainer.appendChild(progressInfo);

    // 创建时间显示
    const timeDisplay = document.createElement('div');
    timeDisplay.className = 'progress-info';
    progressInfo.appendChild(timeDisplay);

    const currentTimeEl = document.createElement('span');
    currentTimeEl.className = 'current-time';
    currentTimeEl.textContent = '0:00';
    timeDisplay.appendChild(currentTimeEl);

    const totalTimeEl = document.createElement('span');
    totalTimeEl.className = 'total-time';
    totalTimeEl.textContent = '0:00';
    timeDisplay.appendChild(totalTimeEl);

    // 创建进度条
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressInfo.appendChild(progressBar);

    const progress = document.createElement('div');
    progress.className = 'progress';
    progressBar.appendChild(progress);

    // 创建播放列表按钮
    const togglePlaylistBtn = document.createElement('button');
    togglePlaylistBtn.className = 'toggle-playlist-btn';
    togglePlaylistBtn.innerHTML = '<i class="fas fa-list"></i>';
    progressContainer.appendChild(togglePlaylistBtn);

    // 创建播放列表部分
    const playlistSection = document.createElement('div');
    playlistSection.className = 'playlist-section';
    musicPlayer.appendChild(playlistSection);

    // 创建播放列表标题
    const playlistTitle = document.createElement('h3');
    playlistTitle.className = 'playlist-title';
    playlistTitle.innerHTML = '<i class="fas fa-list"></i> 播放列表';
    playlistSection.appendChild(playlistTitle);

    // 创建播放列表容器
    const songList = document.createElement('div');
    songList.className = 'playlist';
    songList.id = 'song-list';
    playlistSection.appendChild(songList);

    // 创建音频元素
    const audioPlayer = document.createElement('audio');
    audioPlayer.id = 'audio-player';
    audioPlayer.innerHTML = '<source src="/shared-assets/audio/t-rex-roar.mp3" type="audio/mpeg"> 您的浏览器不支持音频元素。';
    document.body.appendChild(audioPlayer);

    // 创建一个变量来存储计时器ID
    let hideTimer;

    // 创建一个函数来处理播放器隐藏逻辑
    function scheduleHide() {
        // 清除之前的计时器
        if (hideTimer) {
            clearTimeout(hideTimer);
        }

        // 设置新的计时器
        hideTimer = setTimeout(function () {
            musicPlayer.style.display = 'none';
            musicButton.style.display = 'block';
        }, 3000);
    }

    // 初始化播放列表
    songs.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.classList.add('playlist-item');
        if (index === 0) playlistItem.classList.add('active');

        playlistItem.innerHTML = `
            <img src="${song.cover}" alt="歌曲封面">
            <div class="playlist-info">
                <div class="playlist-song-title">${song.title}</div>
                <div class="playlist-song-artist">${song.artist}</div>
            </div>
            <div class="playlist-duration">${song.duration}</div>
        `;

        playlistItem.addEventListener('click', function () {
            // 移除所有active类
            document.querySelectorAll('.playlist-item').forEach(item => {
                item.classList.remove('active');
            });
            // 添加active类到当前项
            this.classList.add('active');

            // 更新歌曲信息
            songTitle.textContent = song.title;
            songArtist.textContent = song.artist;
            albumArt.src = song.cover;

            // 重置进度条和时间显示
            progress.style.width = '0%';
            currentTimeEl.textContent = '0:00';
            totalTimeEl.textContent = song.duration;

            // 播放歌曲
            audioPlayer.play();
            playPauseBtn.querySelector('i').classList.remove('fa-play');
            playPauseBtn.querySelector('i').classList.add('fa-pause');
            albumArt.classList.remove('paused');

            // 重置计时器
            scheduleHide();
        });

        songList.appendChild(playlistItem);
    });

    // 拖拽功能
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    musicButton.addEventListener('dragstart', function (e) {
        isDragging = true;
        const rect = musicButton.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        musicButton.style.opacity = '0.8';
    });

    musicButton.addEventListener('dragend', function (e) {
        isDragging = false;
        musicButton.style.opacity = '1';
    });

    document.addEventListener('dragover', function (e) {
        e.preventDefault();
        if (isDragging) {
            const newX = e.clientX - offsetX;
            const newY = e.clientY - offsetY;
            musicButton.style.left = newX + 'px';
            musicButton.style.top = newY + 'px';
            musicButton.style.right = 'auto';
            musicButton.style.transform = 'none';
        }
    });

    // 点击按钮显示播放器
    musicButton.addEventListener('click', function () {
        const buttonRect = musicButton.getBoundingClientRect();
        const playerRect = musicPlayer.getBoundingClientRect();

        // 隐藏按钮
        musicButton.style.display = 'none';

        // 设置播放器位置
        musicPlayer.style.top = (buttonRect.top + buttonRect.height) + 'px';
        musicPlayer.style.right = '10px';

        // 显示播放器
        musicPlayer.style.display = 'block';

        // 启动计时器
        scheduleHide();
    });

    // 播放/暂停功能
    playPauseBtn.addEventListener('click', function () {
        if (audioPlayer.paused) {
            audioPlayer.play();
            this.querySelector('i').classList.remove('fa-play');
            this.querySelector('i').classList.add('fa-pause');
            albumArt.classList.remove('paused');
        } else {
            audioPlayer.pause();
            this.querySelector('i').classList.remove('fa-pause');
            this.querySelector('i').classList.add('fa-play');
            albumArt.classList.add('paused');
        }
        // 重置计时器
        scheduleHide();
    });

    // 更新进度条
    audioPlayer.addEventListener('timeupdate', function () {
        if (!audioPlayer.paused) {
            const currentTime = audioPlayer.currentTime;
            const duration = audioPlayer.duration;
            const progressPercent = (currentTime / duration) * 100;

            progress.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(currentTime);
        }
    });

    // 点击进度条跳转
    progressBar.addEventListener('click', function (e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;

        audioPlayer.currentTime = (clickX / width) * duration;
        // 重置计时器
        scheduleHide();
    });

    // 上一首功能
    previousBtn.addEventListener('click', function () {
        const activeItem = document.querySelector('.playlist-item.active');
        let prevItem = activeItem.previousElementSibling;

        if (!prevItem) {
            prevItem = document.querySelector('.playlist-item:last-child');
        }

        // 重置进度条和时间显示
        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';

        prevItem.click();
        // 重置计时器
        scheduleHide();
    });

    // 下一首功能
    nextBtn.addEventListener('click', function () {
        const activeItem = document.querySelector('.playlist-item.active');
        let nextItem = activeItem.nextElementSibling;

        if (!nextItem) {
            nextItem = document.querySelector('.playlist-item:first-child');
        }

        // 重置进度条和时间显示
        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';

        nextItem.click();
        // 重置计时器
        scheduleHide();
    });

    // 切换播放列表显示/隐藏
    togglePlaylistBtn.addEventListener('click', function () {
        playlistSection.classList.toggle('show');

        // 更新按钮图标
        if (playlistSection.classList.contains('show')) {
            this.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            this.innerHTML = '<i class="fas fa-list"></i>';
        }
        // 重置计时器
        scheduleHide();
    });

    // 添加鼠标移动事件监听
    musicPlayer.addEventListener('mousemove', scheduleHide);
    musicPlayer.addEventListener('mouseleave', scheduleHide);

    // 格式化时间函数
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';

        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // 初始化显示总时长
    audioPlayer.addEventListener('loadedmetadata', function () {
        totalTimeEl.textContent = formatTime(audioPlayer.duration);
    });
});
