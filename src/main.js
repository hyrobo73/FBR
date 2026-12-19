import './style.css';
import yonginCsvUrl from '../맛집정보/favorite_restaurants_YIN.csv?url';
import yonginCoordinates from './data/favorite_restaurants_YIN.json';
import gwangjuCoordinates from './data/favorite_restaurants_GJU.json';
import sungnamCoordinates from './data/favorite_restaurants_SNM.json';
import hanamCoordinates from './data/favorite_restaurants_HNM.json';
import suwonCoordinates from './data/favorite_restaurants_SWN.json';
import hsCoordinates from './data/favorite_restaurants_HWS.json';
import gmCoordinates from './data/favorite_restaurants_GME.json';
import gimpoCoordinates from './data/favorite_restaurants_GMP.json';
import bucheonCoordinates from './data/favorite_restaurants_BCN.json';
import nyjCoordinates from './data/favorite_restaurants_nyj.json';
import icheonCoordinates from './data/favorite_restaurants_ICN.json';
import gwacheonCoordinates from './data/favorite_restaurants_GCN.json';
import gapyungCoordinates from './data/favorite_restaurants_GPG.json';
import ypCoordinates from './data/favorite_restaurants_YPG.json';
import ycCoordinates from './data/favorite_restaurants_YCN.json';
import ujbCoordinates from './data/favorite_restaurants_ujb.json';
import pjCoordinates from './data/favorite_restaurants_PAJ.json';
import ptCoordinates from './data/favorite_restaurants_PTK.json';
import ansanCoordinates from './data/favorite_restaurants_ASN.json';
import goyangCoordinates from './data/favorite_restaurants_GYG.json';
import shCoordinates from './data/favorite_restaurants_SHG.json';
import ayCoordinates from './data/favorite_restaurants_ANY.json';
import yjCoordinates from './data/favorite_restaurants_YEJ.json';
import grCoordinates from './data/favorite_restaurants_GRI.json';
import ddcCoordinates from './data/favorite_restaurants_ddc.json';
import ansCoordinates from './data/favorite_restaurants_ASG.json';
import yajCoordinates from './data/favorite_restaurants_YJU.json';
import osCoordinates from './data/favorite_restaurants_OSN.json';
import uwCoordinates from './data/favorite_restaurants_UWG.json';
import pcCoordinates from './data/favorite_restaurants_PCN.json';
import gupCoordinates from './data/favorite_restaurants_GNP.json';
import { createConfiguredMap, fitMapToPlaces, loadKakaoMaps, YONGIN_CONFIG } from './map.js';
import { findPlaceDetails, loadRestaurantCsv, locateRestaurants } from './places.js';
import { createMarkerManager } from './markers.js';
import { setupRoadview } from './roadview.js';
import { getCurrentPosition, showCurrentPosition } from './geolocation.js';

const cityKey = document.documentElement.dataset.city || 'yongin';
const cityConfigs = {
  yongin: { cityName: '용인시', source: 'favorite_restaurants_YIN.json', coordinates: yonginCoordinates, map: YONGIN_CONFIG },
  gwangju: { cityName: '광주시', source: 'favorite_restaurants_GJU.json', coordinates: gwangjuCoordinates, map: { center: { lat: 37.4095, lng: 127.2550 }, level: 9 } },
  sungnam: { cityName: '성남시', source: 'favorite_restaurants_SNM.json', coordinates: sungnamCoordinates, map: { center: { lat: 37.4202, lng: 127.1265 }, level: 9 } },
  hanam: { cityName: '하남시', source: 'favorite_restaurants_HNM.json', coordinates: hanamCoordinates, map: { center: { lat: 37.5393, lng: 127.2148 }, level: 8 } },
  suwon: { cityName: '수원시', source: 'favorite_restaurants_SWN.json', coordinates: suwonCoordinates, map: { center: { lat: 37.2636, lng: 127.0286 }, level: 8 } },
  hs: { cityName: '화성시', source: 'favorite_restaurants_HWS.json', coordinates: hsCoordinates, map: { center: { lat: 37.168, lng: 126.92 }, level: 9 } },
  gm: { cityName: '광명시', source: 'favorite_restaurants_GME.json', coordinates: gmCoordinates, map: { center: { lat: 37.448, lng: 126.873 }, level: 8 } },
  gimpo: { cityName: '김포시', source: 'favorite_restaurants_GMP.json', coordinates: gimpoCoordinates, map: { center: { lat: 37.666, lng: 126.65 }, level: 9 } },
  bucheon: { cityName: '부천시', source: 'favorite_restaurants_BCN.json', coordinates: bucheonCoordinates, map: { center: { lat: 37.499, lng: 126.784 }, level: 8 } },
  nyj: { cityName: '남양주시', source: 'favorite_restaurants_nyj.json', coordinates: nyjCoordinates, map: { center: { lat: 37.64, lng: 127.24 }, level: 9 } },
  icheon: { cityName: '이천시', source: 'favorite_restaurants_ICN.json', coordinates: icheonCoordinates, map: { center: { lat: 37.19, lng: 127.49 }, level: 9 } },
  gwacheon: { cityName: '과천시', source: 'favorite_restaurants_GCN.json', coordinates: gwacheonCoordinates, map: { center: { lat: 37.434, lng: 127.004 }, level: 8 } },
  gapyung: { cityName: '가평군', source: 'favorite_restaurants_GPG.json', coordinates: gapyungCoordinates, map: { center: { lat: 37.776, lng: 127.420 }, level: 9 } },
  yp: { cityName: '양평군', source: 'favorite_restaurants_YPG.json', coordinates: ypCoordinates, map: { center: { lat: 37.531, lng: 127.534 }, level: 9 } },
  yc: { cityName: '연천군', source: 'favorite_restaurants_YCN.json', coordinates: ycCoordinates, map: { center: { lat: 38.087, lng: 127.027 }, level: 9 } },
  ujb: { cityName: '의정부시', source: 'favorite_restaurants_ujb.json', coordinates: ujbCoordinates, map: { center: { lat: 37.733, lng: 127.066 }, level: 8 } },
  pj: { cityName: '파주시', source: 'favorite_restaurants_PAJ.json', coordinates: pjCoordinates, map: { center: { lat: 37.841, lng: 126.816 }, level: 9 } },
  pt: { cityName: '평택시', source: 'favorite_restaurants_PTK.json', coordinates: ptCoordinates, map: { center: { lat: 37.035, lng: 126.993 }, level: 9 } },
  ansan: { cityName: '안산시', source: 'favorite_restaurants_ASN.json', coordinates: ansanCoordinates, map: { center: { lat: 37.322, lng: 126.834 }, level: 8 } },
  goyang: { cityName: '고양시', source: 'favorite_restaurants_GYG.json', coordinates: goyangCoordinates, map: { center: { lat: 37.653, lng: 126.827 }, level: 9 } },
  sh: { cityName: '시흥시', source: 'favorite_restaurants_SHG.json', coordinates: shCoordinates, map: { center: { lat: 37.395, lng: 126.761 }, level: 9 } },
  ay: { cityName: '안양시', source: 'favorite_restaurants_ANY.json', coordinates: ayCoordinates, map: { center: { lat: 37.393, lng: 126.956 }, level: 8 } },
  yj: { cityName: '여주시', source: 'favorite_restaurants_YEJ.json', coordinates: yjCoordinates, map: { center: { lat: 37.291, lng: 127.618 }, level: 9 } },
  gr: { cityName: '구리시', source: 'favorite_restaurants_GRI.json', coordinates: grCoordinates, map: { center: { lat: 37.611, lng: 127.132 }, level: 8 } },
  ddc: { cityName: '동두천시', source: 'favorite_restaurants_ddc.json', coordinates: ddcCoordinates, map: { center: { lat: 37.914, lng: 127.059 }, level: 8 } },
  ans: { cityName: '안성시', source: 'favorite_restaurants_ASG.json', coordinates: ansCoordinates, map: { center: { lat: 37.032, lng: 127.314 }, level: 9 } },
  yaj: { cityName: '양주시', source: 'favorite_restaurants_YJU.json', coordinates: yajCoordinates, map: { center: { lat: 37.799, lng: 127.021 }, level: 9 } },
  os: { cityName: '오산시', source: 'favorite_restaurants_OSN.json', coordinates: osCoordinates, map: { center: { lat: 37.164, lng: 127.056 }, level: 8 } },
  uw: { cityName: '의왕시', source: 'favorite_restaurants_UWG.json', coordinates: uwCoordinates, map: { center: { lat: 37.364, lng: 126.985 }, level: 8 } },
  pc: { cityName: '포천시', source: 'favorite_restaurants_PCN.json', coordinates: pcCoordinates, map: { center: { lat: 37.925, lng: 127.261 }, level: 10 } },
  gup: { cityName: '군포시', source: 'favorite_restaurants_GNP.json', coordinates: gupCoordinates, map: { center: { lat: 37.360, lng: 126.937 }, level: 8 } },
};
const appConfig = cityConfigs[cityKey] || cityConfigs.yongin;

const elements = {
  map: document.querySelector('#map'),
  list: document.querySelector('#restaurant-list'),
  status: document.querySelector('#status'),
  count: document.querySelector('#result-count'),
  resultLabel: document.querySelector('#result-label'),
  searchForm: document.querySelector('#search-form'),
  searchInput: document.querySelector('#search-input'),
  locationButton: document.querySelector('#location-button'),
  mobileListButton: document.querySelector('#mobile-list-button'),
  mobileListClose: document.querySelector('#mobile-list-close'),
  listDragHandle: document.querySelector('#list-drag-handle'),
  sidebar: document.querySelector('.sidebar'),
  mapShell: document.querySelector('.map-shell'),
  categoryTabs: [...document.querySelectorAll('#category-tabs button')],
  mapTypeButtons: [...document.querySelectorAll('#map-type-buttons button')],
  dialog: document.querySelector('#place-dialog'),
  dialogClose: document.querySelector('#dialog-close'),
  dialogListButton: document.querySelector('#dialog-list-button'),
  dialogCategory: document.querySelector('#dialog-category'),
  dialogName: document.querySelector('#dialog-name'),
  dialogRating: document.querySelector('#dialog-rating'),
  dialogAddress: document.querySelector('#dialog-address'),
  dialogPhone: document.querySelector('#dialog-phone'),
  dialogPhoneRow: document.querySelector('#dialog-phone-row'),
  dialogHelp: document.querySelector('#dialog-help'),
  dialogLink: document.querySelector('#dialog-kakao-link'),
  reviewFrame: document.querySelector('#review-frame'),
  reviewBack: document.querySelector('#review-back'),
  reviewExternal: document.querySelector('.review-external'),
  dialogDragHandle: document.querySelector('#dialog-drag-handle'),
};

const state = {
  allPlaces: [],
  visiblePlaces: [],
  category: '전체',
  query: '',
  map: null,
  markerManager: null,
  roadview: null,
  locationMarker: null,
  selectedPlaceId: null,
  detailRequestId: 0,
};

let mapLocationButton;
let mapZoomSlider;
let mapControlStack;
let dialogDrag = null;
let listDrag = null;
let cancelPendingMapFit = null;

function isMobileLayout() {
  return window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1366px)').matches;
}

function closePlacePanel() {
  elements.dialog.hidden = true;
  elements.dialog.classList.remove('is-open', 'is-dragging', 'showing-reviews');
  elements.reviewFrame.removeAttribute('src');
  state.selectedPlaceId = null;
  state.detailRequestId += 1;
  dialogDrag = null;
  syncMapControlsWithPanels();
}

function syncMapControlsWithPanels() {
  const openPanel = elements.dialog.classList.contains('is-open')
    ? elements.dialog
    : elements.sidebar.classList.contains('is-open') ? elements.sidebar : null;
  if (!isMobileLayout() || !openPanel) {
    elements.mapShell.classList.remove('has-place-sheet');
    elements.mapShell.style.removeProperty('--sheet-offset');
    return;
  }
  elements.mapShell.classList.add('has-place-sheet');
  elements.mapShell.style.setProperty('--sheet-offset', `${openPanel.getBoundingClientRect().height}px`);
}

function escapeHtml(value = '') {
  const node = document.createElement('div');
  node.textContent = value;
  return node.innerHTML;
}

function setStatus(message = '', type = '') {
  elements.status.textContent = message;
  elements.status.className = `status${type ? ` status--${type}` : ''}`;
  elements.status.hidden = !message;
}

function setMobileListOpen(isOpen) {
  elements.sidebar.classList.toggle('is-open', isOpen);
  if (!isOpen) elements.sidebar.classList.remove('is-dragging');
  elements.mobileListButton.setAttribute('aria-expanded', String(isOpen));
  elements.mobileListClose.setAttribute('aria-expanded', String(isOpen));
  requestAnimationFrame(syncMapControlsWithPanels);
}

function selectListItem(place) {
  const item = elements.list.querySelector(`[data-id="${CSS.escape(place.id)}"]`);
  if (!item) return;
  elements.list.querySelector('.is-selected')?.classList.remove('is-selected');
  item.classList.add('is-selected');
  item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function createListItem(place, index) {
  const item = document.createElement('li');
  item.className = 'restaurant-card';
  item.dataset.id = place.id;
  const safeName = escapeHtml(place.name);
  const safeAddress = escapeHtml(place.address || '주소 정보 없음');
  const meta = escapeHtml([place.category, place.phone].filter(Boolean).join(' · '));
  const reviewCount = Number(place.reviewCount);
  const reviewLabel = place.reviewCount != null && place.reviewCount !== '' && Number.isFinite(reviewCount)
    ? `<span class="review-count">리뷰 ${reviewCount.toLocaleString('ko-KR')}건</span>`
    : '';
  item.innerHTML = `
    <button type="button" aria-label="${safeName} ${isMobileLayout() ? '카카오맵 리뷰 보기' : '상세정보 보기'}">
      <span class="rank">${String(index + 1).padStart(2, '0')}</span>
      <span class="card-content">
        <span class="card-top"><strong>${safeName}</strong><span class="rating"><span aria-hidden="true">★</span> ${place.rating.toFixed(2)}${reviewLabel}</span></span>
        <span class="address">${safeAddress}</span>
        <span class="category">${meta}</span>
      </span>
      <span class="arrow" aria-hidden="true">→</span>
    </button>`;
  item.querySelector('button').addEventListener('click', () => {
    state.markerManager.open(place);
    if (isMobileLayout()) {
      openPlaceDialog(place);
      showReviewsForPlace(place);
      setMobileListOpen(false);
      return;
    }
    handlePlaceSelect(place);
  });
  return item;
}

function renderPlaces(places, { fit = true } = {}) {
  cancelPendingMapFit?.();
  cancelPendingMapFit = null;
  state.visiblePlaces = places;
  elements.list.replaceChildren(...places.map(createListItem));
  elements.count.textContent = `${places.length}곳`;
  state.markerManager.render(places);
  state.roadview?.setPlaces(places);
  if (fit) cancelPendingMapFit = fitMapToPlaces(state.map, places);
  if (!places.length) setStatus('조건에 맞는 맛집을 찾지 못했어요.', 'empty');
  else setStatus();
}

function applyFilters({ fit = true } = {}) {
  const normalizeSearchText = (value = '') => value
    .normalize('NFKC')
    .toLocaleLowerCase('ko-KR')
    .replace(/[\s\p{P}\p{S}]/gu, '');
  const queryTokens = state.query.trim().split(/\s+/).filter(Boolean).map(normalizeSearchText);
  const places = state.allPlaces.filter((place) => {
    const categoryMatches = state.category === '전체' || place.category === state.category;
    const name = normalizeSearchText(place.name);
    const address = normalizeSearchText(place.address);
    const kakaoCategory = normalizeSearchText(place.kakaoCategory);
    const lotAddress = normalizeSearchText(place.lotAddress);
    const queryMatches = queryTokens.every((token) => !token
      || name.includes(token)
      || address.includes(token)
      || kakaoCategory.includes(token)
      || lotAddress.includes(token));
    return categoryMatches && queryMatches;
  });
  elements.resultLabel.textContent = state.query ? `${state.category} · “${state.query}”` : `${state.category} 맛집`;
  renderPlaces(places, { fit });
}

function updateDialog(place, { preserveReviewView = false } = {}) {
  if (!preserveReviewView) {
    elements.dialog.classList.remove('showing-reviews');
    elements.reviewFrame.removeAttribute('src');
  }
  elements.dialog.dataset.category = place.category || '전체';
  elements.dialogCategory.textContent = place.category || '음식점';
  elements.dialogName.textContent = place.name;
  elements.dialogRating.textContent = place.rating?.toFixed(2) || '정보 없음';
  elements.dialogAddress.textContent = place.address || '주소 정보 없음';
  elements.dialogPhone.textContent = place.phone || '';
  elements.dialogPhoneRow.hidden = !place.phone;
  elements.dialogLink.href = place.url || `https://map.kakao.com/link/search/${encodeURIComponent(place.name)}`;
}

async function openPlaceDialog(place) {
  state.selectedPlaceId = place.id;
  const requestId = ++state.detailRequestId;
  const hadPlaceUrl = Boolean(getKakaoPlaceUrl(place));
  elements.dialogDragHandle.setAttribute('aria-label', isMobileLayout() ? '상세 패널 크기 조절' : '음식점 정보창 이동: 방향키 사용');
  updateDialog(place);
  elements.dialog.style.removeProperty('--sheet-height');
  elements.dialog.classList.remove('is-dragging');
  elements.dialogHelp.textContent = place.url
    ? '카카오 평점과 방문자 리뷰는 카카오맵 상세 페이지에서 확인할 수 있어요.'
    : '카카오맵 장소 정보를 확인하고 있어요…';
  elements.dialog.hidden = false;
  elements.dialog.classList.add('is-open');
  requestAnimationFrame(syncMapControlsWithPanels);
  if (place.url && place.phone) return;

  try {
    const details = await findPlaceDetails(place);
    if (requestId !== state.detailRequestId || state.selectedPlaceId !== place.id) return;
    Object.assign(place, details);
    updateDialog(place, { preserveReviewView: true });
    if (!hadPlaceUrl && getKakaoPlaceUrl(place) && elements.dialog.classList.contains('showing-reviews')) {
      showReviewsForPlace(place);
    }
    elements.dialogHelp.textContent = '카카오 평점과 방문자 리뷰는 카카오맵 상세 페이지에서 확인할 수 있어요.';
  } catch {
    if (requestId !== state.detailRequestId) return;
    elements.dialogHelp.textContent = '장소 상세정보를 불러오지 못했어요. 카카오맵 검색 결과에서 확인해 주세요.';
  }
}

function handlePlaceSelect(place) {
  selectListItem(place);
  openPlaceDialog(place);
  showReviewsForPlace(place);
}

function getKakaoPlaceUrl(place) {
  if (place.kakaoId) return `https://place.map.kakao.com/${encodeURIComponent(place.kakaoId)}`;
  if (place.url?.includes('place.map.kakao.com')) return place.url.replace(/^http:/, 'https:');
  return '';
}

function showReviewsForPlace(place) {
  const reviewUrl = getKakaoPlaceUrl(place) || elements.dialogLink.href;
  elements.reviewFrame.src = reviewUrl;
  elements.reviewExternal.href = reviewUrl;
  elements.reviewBack.textContent = isMobileLayout() ? '목록보기' : '맛집 정보로';
  elements.dialog.classList.add('showing-reviews');
  requestAnimationFrame(syncMapControlsWithPanels);
}

function showReviews(event) {
  event.preventDefault();
  const place = state.allPlaces.find((item) => item.id === state.selectedPlaceId);
  if (place) showReviewsForPlace(place);
}

async function loadRestaurants() {
  if (appConfig.coordinates.restaurants?.length) {
    state.allPlaces = appConfig.coordinates.restaurants;
    applyFilters();
    const unmatchedCount = appConfig.coordinates.unmatchedRestaurants?.length ?? appConfig.coordinates.unmatchedCount;
    if (unmatchedCount) {
      setStatus(`Kakao 장소와 매칭되지 않은 ${unmatchedCount}곳은 지도에서 제외했어요.`, 'notice');
    }
    return;
  }

  if (cityKey !== 'yongin') {
    throw new Error(`${appConfig.cityName} 음식점 좌표 데이터가 없습니다. ${appConfig.source} 파일을 확인해 주세요.`);
  }

  const restaurants = await loadRestaurantCsv(yonginCsvUrl);
  if (restaurants.length && restaurants.every((place) => Number.isFinite(place.lat) && Number.isFinite(place.lng))) {
    state.allPlaces = restaurants;
    applyFilters();
    return;
  }
  const cacheKey = 'yongin-utf8-csv-restaurant-coordinates-v3';
  let cached = [];
  try {
    cached = JSON.parse(localStorage.getItem(cacheKey) || '[]');
  } catch {
    localStorage.removeItem(cacheKey);
  }
  const cachedByAddress = new Map(cached.map((place) => [place.address, place]));
  const alreadyLocated = restaurants.flatMap((place) => {
    const saved = cachedByAddress.get(place.address);
    return saved ? [{ ...place, lat: saved.lat, lng: saved.lng, kakaoId: saved.kakaoId, phone: saved.phone, url: saved.url }] : [];
  });
  const unresolved = restaurants.filter((place) => !cachedByAddress.has(place.address));

  if (unresolved.length) {
    elements.count.textContent = `${alreadyLocated.length} / ${restaurants.length}`;
    setStatus(`좌표 JSON이 없어 ${unresolved.length}개 주소를 처음 한 번만 확인하고 있어요…`);
    const newlyLocated = await locateRestaurants(unresolved, (done) => {
      elements.count.textContent = `${alreadyLocated.length + done} / ${restaurants.length}`;
    });
    cached = [...alreadyLocated, ...newlyLocated].sort((a, b) => b.rating - a.rating);
    try {
      localStorage.setItem(cacheKey, JSON.stringify(cached));
    } catch {
      // 저장 공간을 사용할 수 없어도 현재 화면 표시는 계속합니다.
    }
  } else {
    cached = alreadyLocated.sort((a, b) => b.rating - a.rating);
  }

  state.allPlaces = cached;
  applyFilters();
  if (cached.length < restaurants.length) setStatus(`주소를 확인할 수 없는 ${restaurants.length - cached.length}곳은 제외했어요.`, 'notice');
}

function bindEvents() {
  const categoryTabs = document.querySelector('#category-tabs');
  ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach((type) => {
    categoryTabs.addEventListener(type, (event) => event.stopPropagation(), { passive: true });
  });
  elements.categoryTabs.forEach((tab) => tab.addEventListener('click', () => {
    state.category = tab.dataset.category;
    elements.mapShell.dataset.theme = state.category;
    document.documentElement.dataset.theme = state.category;
    elements.categoryTabs.forEach((candidate) => {
      const active = candidate === tab;
      candidate.classList.toggle('is-active', active);
      candidate.setAttribute('aria-pressed', String(active));
    });
    applyFilters({ fit: false });
  }));

  elements.searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    state.query = elements.searchInput.value.trim();
    applyFilters();
  });
  elements.searchInput.addEventListener('search', () => {
    state.query = elements.searchInput.value.trim();
    applyFilters();
  });

  const locateCurrentPosition = async () => {
    elements.locationButton.disabled = true;
    if (mapLocationButton) mapLocationButton.disabled = true;
    setStatus('현재 위치를 확인하고 있어요…');
    try {
      const position = await getCurrentPosition();
      state.locationMarker = showCurrentPosition(state.map, position, state.locationMarker);
      const accuracyText = position.accuracy ? ` (정확도 약 ${Math.round(position.accuracy)}m)` : '';
      setStatus(`현재 위치로 이동했어요.${accuracyText}`, 'notice');
    } catch (error) {
      setStatus(error.message, 'error');
    } finally {
      elements.locationButton.disabled = false;
      if (mapLocationButton) mapLocationButton.disabled = false;
    }
  };
  elements.locationButton.addEventListener('click', locateCurrentPosition);
  mapLocationButton?.addEventListener('click', locateCurrentPosition);
  elements.mapShell.querySelector('[data-zoom-in]').addEventListener('click', () => state.map.setLevel(Math.max(1, state.map.getLevel() - 1)));
  elements.mapShell.querySelector('[data-zoom-out]').addEventListener('click', () => state.map.setLevel(Math.min(14, state.map.getLevel() + 1)));
  mapZoomSlider.addEventListener('input', () => state.map.setLevel(Number(mapZoomSlider.value)));
  kakao.maps.event.addListener(state.map, 'zoom_changed', () => {
    mapZoomSlider.value = String(state.map.getLevel());
  });

  elements.mobileListButton.addEventListener('click', () => setMobileListOpen(true));
  elements.mobileListClose.addEventListener('click', () => setMobileListOpen(false));
  const finishListDrag = (event) => {
    if (!listDrag || event.pointerId !== listDrag.pointerId) return;
    const heightRatio = elements.sidebar.getBoundingClientRect().height / window.innerHeight;
    const snapRatio = heightRatio < 0.43 ? 0.34 : heightRatio < 0.59 ? 0.52 : 0.66;
    elements.sidebar.style.setProperty('--list-sheet-height', `${snapRatio * 100}dvh`);
    elements.sidebar.classList.remove('is-dragging');
    syncMapControlsWithPanels();
    if (elements.listDragHandle.hasPointerCapture(event.pointerId)) {
      elements.listDragHandle.releasePointerCapture(event.pointerId);
    }
    listDrag = null;
  };
  elements.listDragHandle.addEventListener('pointerdown', (event) => {
    if (!isMobileLayout() || !elements.sidebar.classList.contains('is-open') || event.button !== 0) return;
    event.preventDefault();
    listDrag = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: elements.sidebar.getBoundingClientRect().height,
    };
    elements.sidebar.classList.add('is-dragging');
    elements.listDragHandle.setPointerCapture(event.pointerId);
  });
  elements.listDragHandle.addEventListener('pointermove', (event) => {
    if (!listDrag || event.pointerId !== listDrag.pointerId) return;
    event.preventDefault();
    const minHeight = window.innerHeight * 0.3;
    const maxHeight = window.innerHeight * 0.66;
    const height = Math.max(minHeight, Math.min(maxHeight, listDrag.startHeight + listDrag.startY - event.clientY));
    elements.sidebar.style.setProperty('--list-sheet-height', `${height}px`);
    syncMapControlsWithPanels();
  });
  elements.listDragHandle.addEventListener('pointerup', finishListDrag);
  elements.listDragHandle.addEventListener('pointercancel', finishListDrag);
  elements.listDragHandle.addEventListener('keydown', (event) => {
    if (!isMobileLayout() || !elements.sidebar.classList.contains('is-open') || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const currentRatio = elements.sidebar.getBoundingClientRect().height / window.innerHeight;
    const nextRatio = event.key === 'ArrowUp'
      ? (currentRatio < 0.43 ? 0.52 : 0.66)
      : (currentRatio > 0.59 ? 0.52 : 0.34);
    elements.sidebar.style.setProperty('--list-sheet-height', `${nextRatio * 100}dvh`);
    syncMapControlsWithPanels();
  });
  elements.mapTypeButtons.forEach((button) => button.addEventListener('click', () => {
    const mapType = button.dataset.mapType === 'HYBRID' ? kakao.maps.MapTypeId.HYBRID : kakao.maps.MapTypeId.ROADMAP;
    state.map.setMapTypeId(mapType);
    elements.mapTypeButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle('is-active', active);
      candidate.setAttribute('aria-pressed', String(active));
    });
  }));
  elements.dialogClose.addEventListener('click', closePlacePanel);
  elements.dialogListButton.addEventListener('click', () => {
    closePlacePanel();
    setMobileListOpen(true);
  });
  elements.dialogLink.addEventListener('click', showReviews);
  elements.reviewBack.addEventListener('click', () => {
    if (isMobileLayout()) {
      closePlacePanel();
      setMobileListOpen(true);
      return;
    }
    elements.reviewFrame.removeAttribute('src');
    elements.dialog.classList.remove('showing-reviews');
    requestAnimationFrame(syncMapControlsWithPanels);
  });
  elements.dialog.addEventListener('click', (event) => {
    if (!isMobileLayout() && event.target === elements.dialog) closePlacePanel();
  });
  const moveDialog = (centerX, centerY) => {
    const rect = elements.dialog.getBoundingClientRect();
    const halfWidth = Math.min(rect.width / 2, window.innerWidth / 2);
    const halfHeight = Math.min(rect.height / 2, window.innerHeight / 2);
    elements.dialog.style.setProperty('--dialog-x', `${Math.max(halfWidth, Math.min(window.innerWidth - halfWidth, centerX))}px`);
    elements.dialog.style.setProperty('--dialog-y', `${Math.max(halfHeight, Math.min(window.innerHeight - halfHeight, centerY))}px`);
  };
  const finishDialogDrag = (event) => {
    if (!dialogDrag || event.pointerId !== dialogDrag.pointerId) return;
    if (dialogDrag.mobile) {
      const currentHeight = elements.dialog.getBoundingClientRect().height;
      const heightRatio = currentHeight / window.innerHeight;
      const snapRatio = heightRatio < 0.48 ? 0.34 : heightRatio < 0.8 ? 0.62 : 1;
      elements.dialog.style.setProperty('--sheet-height', `${snapRatio * 100}dvh`);
    }
    elements.dialog.classList.remove('is-dragging');
    syncMapControlsWithPanels();
    if (elements.dialogDragHandle.hasPointerCapture(event.pointerId)) {
      elements.dialogDragHandle.releasePointerCapture(event.pointerId);
    }
    dialogDrag = null;
  };
  elements.dialogDragHandle.addEventListener('pointerdown', (event) => {
    if (!elements.dialog.classList.contains('is-open') || event.button !== 0) return;
    event.preventDefault();
    const rect = elements.dialog.getBoundingClientRect();
    dialogDrag = {
      pointerId: event.pointerId,
      mobile: isMobileLayout(),
      startX: event.clientX,
      startY: event.clientY,
      startHeight: rect.height,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    };
    elements.dialog.classList.add('is-dragging');
    elements.dialogDragHandle.setPointerCapture(event.pointerId);
  });
  elements.dialogDragHandle.addEventListener('pointermove', (event) => {
    if (!dialogDrag || event.pointerId !== dialogDrag.pointerId) return;
    event.preventDefault();
    if (!dialogDrag.mobile) {
      moveDialog(dialogDrag.centerX + event.clientX - dialogDrag.startX, dialogDrag.centerY + event.clientY - dialogDrag.startY);
      return;
    }
    const minHeight = window.innerHeight * 0.3;
    const maxHeight = window.innerHeight;
    const height = Math.max(minHeight, Math.min(maxHeight, dialogDrag.startHeight + dialogDrag.startY - event.clientY));
    elements.dialog.style.setProperty('--sheet-height', `${height}px`);
    syncMapControlsWithPanels();
  });
  elements.dialogDragHandle.addEventListener('pointerup', finishDialogDrag);
  elements.dialogDragHandle.addEventListener('pointercancel', finishDialogDrag);
  elements.dialogDragHandle.addEventListener('keydown', (event) => {
    if (!elements.dialog.classList.contains('is-open')) return;
    if (!isMobileLayout()) {
      const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      const rect = elements.dialog.getBoundingClientRect();
      moveDialog(rect.left + rect.width / 2 + direction[0] * 20, rect.top + rect.height / 2 + direction[1] * 20);
      return;
    }
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const currentRatio = elements.dialog.getBoundingClientRect().height / window.innerHeight;
    const nextRatio = event.key === 'ArrowUp'
      ? (currentRatio < 0.48 ? 0.62 : 1)
      : (currentRatio > 0.8 ? 0.62 : 0.34);
    elements.dialog.style.setProperty('--sheet-height', `${nextRatio * 100}dvh`);
    syncMapControlsWithPanels();
  });
  window.addEventListener('resize', () => {
    if (isMobileLayout() || !elements.dialog.classList.contains('is-open') || !elements.dialog.style.getPropertyValue('--dialog-x')) return;
    const rect = elements.dialog.getBoundingClientRect();
    moveDialog(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });
}

async function initialize() {
  try {
    await loadKakaoMaps(import.meta.env.VITE_KAKAO_MAP_API_KEY);
    state.map = createConfiguredMap(elements.map, appConfig.map);
    state.roadview = setupRoadview(state.map, elements.mapShell);
    mapControlStack = document.createElement('div');
    mapControlStack.className = 'map-control-stack';
    mapControlStack.innerHTML = '<div class="map-zoom-control" role="group" aria-label="지도 축척 조절"><button type="button" data-zoom-in aria-label="지도 확대">+</button><input type="range" min="1" max="14" step="1" aria-label="지도 축척" /><button type="button" data-zoom-out aria-label="지도 축소">−</button></div>';
    mapLocationButton = document.createElement('button');
    mapLocationButton.type = 'button';
    mapLocationButton.className = 'map-location-control';
    mapLocationButton.title = '현재 위치로 이동';
    mapLocationButton.setAttribute('aria-label', '현재 위치로 이동');
    mapLocationButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.5"></circle><circle cx="12" cy="12" r="2"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"></path></svg>';
    mapControlStack.append(mapLocationButton);
    elements.mapShell.append(mapControlStack);
    mapZoomSlider = mapControlStack.querySelector('input[type="range"]');
    mapZoomSlider.value = String(appConfig.map.level);
    state.markerManager = createMarkerManager(state.map, handlePlaceSelect, { showRatings: true });
    bindEvents();
    await loadRestaurants();
  } catch (error) {
    setStatus(error.message, 'error');
    elements.count.textContent = '설정 필요';
    elements.map.innerHTML = '<div class="map-error"><strong>지도를 표시할 수 없어요.</strong><p>.env 파일에 Kakao JavaScript 키를 설정해 주세요.</p></div>';
  }
}

initialize();
