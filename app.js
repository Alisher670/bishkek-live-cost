(() => {
  'use strict';

  const WORK_DAYS_PER_MONTH = 22;
  const ROOM_AREAS = { oneRoom: 42, twoRoom: 65, threeRoom: 90 };
  const CURRENCY_FORMATTER = new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 0
  });
  const state = {
    mode: 'rent',
    districtId: bishkekDistricts[0].id,
    rooms: 'oneRoom',
    area: ROOM_AREAS.oneRoom,
    downPaymentPercent: 20,
    loanTermYears: 10,
    interestRatePercent: 14,
    season: 'summer',
    transport: 'public'
  };

  const elements = {
    districtSelect: document.getElementById('district-select'),
    transportSelect: document.getElementById('transport-select'),
    totalCost: document.getElementById('total-cost'),
    totalContext: document.getElementById('total-context'),
    housingLabel: document.getElementById('housing-label'),
    housingCost: document.getElementById('housing-cost'),
    utilitiesCost: document.getElementById('utilities-cost'),
    utilitiesSeason: document.getElementById('utilities-season'),
    transportCost: document.getElementById('transport-cost'),
    modeNote: document.getElementById('mode-note'),
    mortgageSettings: document.getElementById('mortgage-settings'),
    areaRange: document.getElementById('area-range'),
    areaValue: document.getElementById('area-value'),
    downPaymentRange: document.getElementById('down-payment-range'),
    downPaymentValue: document.getElementById('down-payment-value'),
    loanTerm: document.getElementById('loan-term'),
    interestRateRange: document.getElementById('interest-rate-range'),
    interestRateValue: document.getElementById('interest-rate-value'),
    purchaseSummary: document.getElementById('purchase-summary'),
    apartmentPrice: document.getElementById('apartment-price'),
    pricePerSqm: document.getElementById('price-per-sqm'),
    downPaymentAmount: document.getElementById('down-payment-amount'),
    downPaymentCaption: document.getElementById('down-payment-caption'),
    monthlyPayment: document.getElementById('monthly-payment'),
    loanCaption: document.getElementById('loan-caption'),
    totalBankPayments: document.getElementById('total-bank-payments'),
    interestOverpayment: document.getElementById('interest-overpayment'),
    transportNote: document.getElementById('transport-note'),
    districtName: document.getElementById('district-name'),
    districtDescription: document.getElementById('district-description'),
    ecologyScore: document.getElementById('ecology-score'),
    ecologyBar: document.getElementById('ecology-bar'),
    infraScore: document.getElementById('infra-score'),
    infraBar: document.getElementById('infra-bar'),
    commuteTime: document.getElementById('commute-time')
  };

  function formatMoney(amount) {
    return CURRENCY_FORMATTER.format(Math.round(amount));
  }

  function getMortgageDetails(district) {
    const apartmentPrice = district.buyPerSqm * state.area;
    const downPayment = apartmentPrice * state.downPaymentPercent / 100;
    const loanPrincipal = apartmentPrice - downPayment;
    const numberOfPayments = state.loanTermYears * 12;
    const monthlyRate = state.interestRatePercent / 100 / 12;
    const monthlyPayment = monthlyRate === 0
      ? loanPrincipal / numberOfPayments
      : loanPrincipal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
    const totalBankPayments = downPayment + monthlyPayment * numberOfPayments;

    return {
      apartmentPrice,
      downPayment,
      loanPrincipal,
      monthlyPayment,
      totalBankPayments,
      interestOverpayment: totalBankPayments - apartmentPrice,
      numberOfPayments
    };
  }

  function getHousingCost(district) {
    if (state.mode === 'rent') {
      return district.rent[state.rooms];
    }

    return getMortgageDetails(district).monthlyPayment;
  }

  function getTransportCost(district) {
    if (state.transport === 'public') {
      return 1500;
    }

    if (state.transport === 'taxi') {
      const oneWayFare = 100 + district.commuteTime * 8;
      return oneWayFare * 2 * WORK_DAYS_PER_MONTH;
    }

    const estimatedSpeedKmh = 25;
    const fuelConsumptionPer100Km = 9;
    const fuelPricePerLiter = 75;
    const roundTripDistanceKm = (district.commuteTime / 60) * estimatedSpeedKmh * 2;
    return roundTripDistanceKm * fuelConsumptionPer100Km / 100 *
      fuelPricePerLiter * WORK_DAYS_PER_MONTH;
  }

  function getMonthlyCosts(district, season) {
    return {
      housing: getHousingCost(district),
      utilities: district.utilities[season],
      transport: getTransportCost(district)
    };
  }

  function getTotal(costs) {
    return costs.housing + costs.utilities + costs.transport;
  }

  function updateButtonStates(selector, dataAttribute, selectedValue) {
    document.querySelectorAll(selector).forEach((button) => {
      const isSelected = button.dataset[dataAttribute] === selectedValue;
      button.setAttribute('aria-pressed', String(isSelected));
      button.className = `${button.className.replace(/\s*(?:bg-blue-600|text-white|border-blue-600|shadow-sm|bg-white|text-slate-600|border-slate-200|hover:border-slate-300|bg-blue-50)\b/g, '')} ${
        isSelected
          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
      }`;
    });
  }

  bishkekDistricts.forEach((district) => {
    const option = document.createElement('option');
    option.value = district.id;
    option.textContent = district.name;
    elements.districtSelect.append(option);
  });

  const chart = new Chart(document.getElementById('expenses-chart'), {
    type: 'bar',
    data: {
      labels: ['Лето', 'Зима'],
      datasets: [
        {
          label: 'Жильё',
          data: [0, 0],
          backgroundColor: '#2563eb',
          borderRadius: 5,
          borderSkipped: false
        },
        {
          label: 'Коммуналка',
          data: [0, 0],
          backgroundColor: '#10b981',
          borderRadius: 5,
          borderSkipped: false
        },
        {
          label: 'Транспорт',
          data: [0, 0],
          backgroundColor: '#f59e0b',
          borderRadius: 5,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            pointStyle: 'circle',
            boxWidth: 8,
            boxHeight: 8,
            padding: 18,
            color: '#64748b',
            font: { size: 11 }
          }
        },
        tooltip: {
          callbacks: {
            label(context) {
              return `${context.dataset.label}: ${formatMoney(context.parsed.y)} сом`;
            },
            footer(items) {
              const total = items.reduce((sum, item) => sum + item.parsed.y, 0);
              return `Итого: ${formatMoney(total)} сом`;
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { color: '#64748b', font: { size: 12, weight: '600' } },
          border: { display: false }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          grid: { color: '#f1f5f9' },
          ticks: {
            color: '#94a3b8',
            callback(value) {
              return `${formatMoney(value)}`;
            }
          },
          border: { display: false }
        }
      }
    }
  });

  function updateTransportNote() {
    const notes = {
      public: 'Ориентир: 1 500 сом в месяц.',
      taxi: 'Оценка: 100 сом за поездку + 8 сом за минуту, 2 поездки в день × 22 рабочих дня.',
      car: 'Оценка бензина: скорость в пробках 25 км/ч, расход 9 л/100 км, бензин 75 сом/л, 22 рабочих дня.'
    };
    elements.transportNote.textContent = notes[state.transport];
  }

  function render() {
    const district = bishkekDistricts.find((item) => item.id === state.districtId);
    const currentCosts = getMonthlyCosts(district, state.season);
    const summerCosts = getMonthlyCosts(district, 'summer');
    const winterCosts = getMonthlyCosts(district, 'winter');
    const isRent = state.mode === 'rent';
    const mortgage = isRent ? null : getMortgageDetails(district);

    elements.totalCost.textContent = formatMoney(getTotal(currentCosts));
    elements.totalContext.textContent = `${district.name} · ${state.season === 'summer' ? 'летний сезон' : 'зимний сезон'} · ${isRent ? 'аренда' : 'расчёт ипотеки'}`;
    elements.housingLabel.textContent = isRent ? 'Аренда жилья' : 'Платёж по ипотеке';
    elements.housingCost.textContent = `${formatMoney(currentCosts.housing)} сом`;
    elements.utilitiesCost.textContent = `${formatMoney(currentCosts.utilities)} сом`;
    elements.utilitiesSeason.textContent = state.season === 'summer' ? 'летний тариф' : 'зимний тариф';
    elements.transportCost.textContent = `${formatMoney(currentCosts.transport)} сом`;
    elements.modeNote.textContent = isRent
      ? 'Ежемесячная стоимость аренды квартиры.'
      : 'Ориентировочный ежемесячный аннуитетный платёж по ипотеке.';
    elements.mortgageSettings.classList.toggle('hidden', isRent);
    elements.purchaseSummary.classList.toggle('hidden', isRent);
    elements.areaRange.value = state.area;
    elements.areaValue.textContent = state.area;
    elements.downPaymentRange.value = state.downPaymentPercent;
    elements.downPaymentValue.textContent = state.downPaymentPercent;
    elements.loanTerm.value = state.loanTermYears;
    elements.interestRateRange.value = state.interestRatePercent;
    elements.interestRateValue.textContent = Number(state.interestRatePercent).toLocaleString('ru-RU', {
      maximumFractionDigits: 1
    });

    if (mortgage) {
      elements.apartmentPrice.textContent = `${formatMoney(mortgage.apartmentPrice)} сом`;
      elements.pricePerSqm.textContent = formatMoney(district.buyPerSqm);
      elements.downPaymentAmount.textContent = `${formatMoney(mortgage.downPayment)} сом`;
      elements.downPaymentCaption.textContent = `${state.downPaymentPercent}% от стоимости квартиры`;
      elements.monthlyPayment.textContent = `${formatMoney(mortgage.monthlyPayment)} сом`;
      elements.loanCaption.textContent = `${formatMoney(mortgage.loanPrincipal)} сом кредита · ${state.loanTermYears} лет`;
      elements.totalBankPayments.textContent = `${formatMoney(mortgage.totalBankPayments)} сом`;
      elements.interestOverpayment.textContent = `${formatMoney(mortgage.interestOverpayment)} сом`;
    }

    elements.districtName.textContent = district.name;
    elements.districtDescription.textContent = district.description;
    elements.ecologyScore.textContent = district.ecologyScore;
    elements.ecologyBar.style.width = `${district.ecologyScore * 10}%`;
    elements.ecologyBar.parentElement.setAttribute('aria-valuenow', district.ecologyScore);
    elements.infraScore.textContent = district.infraScore;
    elements.infraBar.style.width = `${district.infraScore * 10}%`;
    elements.infraBar.parentElement.setAttribute('aria-valuenow', district.infraScore);
    elements.commuteTime.textContent = district.commuteTime;

    chart.data.datasets[0].data = [summerCosts.housing, winterCosts.housing];
    chart.data.datasets[1].data = [summerCosts.utilities, winterCosts.utilities];
    chart.data.datasets[2].data = [summerCosts.transport, winterCosts.transport];
    chart.update();

    updateTransportNote();
    updateButtonStates('.mode-button', 'mode', state.mode);
    updateButtonStates('.room-button', 'rooms', state.rooms);
    updateButtonStates('.season-button', 'season', state.season);
  }

  document.querySelectorAll('.mode-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.mode = button.dataset.mode;
      render();
    });
  });

  document.querySelectorAll('.room-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.rooms = button.dataset.rooms;
      state.area = ROOM_AREAS[state.rooms];
      render();
    });
  });

  document.querySelectorAll('.season-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.season = button.dataset.season;
      render();
    });
  });

  elements.districtSelect.addEventListener('change', (event) => {
    state.districtId = event.target.value;
    render();
  });

  elements.transportSelect.addEventListener('change', (event) => {
    state.transport = event.target.value;
    render();
  });

  elements.areaRange.addEventListener('input', (event) => {
    state.area = Number(event.target.value);
    render();
  });

  elements.downPaymentRange.addEventListener('input', (event) => {
    state.downPaymentPercent = Number(event.target.value);
    render();
  });

  elements.loanTerm.addEventListener('change', (event) => {
    state.loanTermYears = Number(event.target.value);
    render();
  });

  elements.interestRateRange.addEventListener('input', (event) => {
    state.interestRatePercent = Number(event.target.value);
    render();
  });

  render();
})();