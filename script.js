(function () {

  const templateSelect = document.getElementById('templateSelect')
  const preview = document.getElementById('preview')
  const addEdu = document.getElementById('addEdu')
  const addExp = document.getElementById('addExp')
  const addProj = document.getElementById('addProj')
  const educationList = document.getElementById('educationList')
  const experienceList = document.getElementById('experienceList')
  const projectList = document.getElementById('projectList')
  const downloadPdf = document.getElementById('downloadPdf')
  const printBtn = document.getElementById('printBtn')
  const photoInput = document.getElementById('photoInput')

  const fullNameInput = document.getElementById('fullName')
  const jobTitleInput = document.getElementById('jobTitle')
  const emailInput = document.getElementById('email')
  const phoneInput = document.getElementById('phone')
  const summaryInput = document.getElementById('summary')
  const skillsInput = document.getElementById('skills')



  let state = {
    personal: { name: '', title: '', email: '', phone: '', summary: '', photo: '' },
    education: [],
    experience: [],
    projects: [],
    skills: ''
  }



  function uid () {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
  }



  function makeInput (value, placeholder) {
    const el = document.createElement('input')
    el.type = 'text'
    el.value = value || ''
    el.placeholder = placeholder || ''
    el.className = 'entry-input'
    return el
  }



  function renderLists () {

    educationList.innerHTML = ''
    state.education.forEach(e => {
      const box = document.createElement('div')
      box.className = 'entry'
      const school = makeInput(e.school, 'School / College')
      const degree = makeInput(e.degree, 'Degree & Year')
      school.addEventListener('input', ev => {
        e.school = ev.target.value
        renderPreview()
      })
      degree.addEventListener('input', ev => {
        e.degree = ev.target.value
        renderPreview()
      })
      const remove = document.createElement('button')
      remove.className = 'remove-btn'
      remove.textContent = 'Remove'
      remove.addEventListener('click', () => {
        state.education = state.education.filter(x => x.id !== e.id)
        renderLists()
        renderPreview()
      })
      box.appendChild(school)
      box.appendChild(degree)
      box.appendChild(remove)
      educationList.appendChild(box)
    })



    experienceList.innerHTML = ''
    state.experience.forEach(e => {
      const box = document.createElement('div')
      box.className = 'entry'
      const title = makeInput(e.title, 'Role at Company')
      const period = makeInput(e.period, 'Period')
      const desc = makeInput(e.desc, 'Short description')
      title.addEventListener('input', ev => {
        e.title = ev.target.value
        renderPreview()
      })
      period.addEventListener('input', ev => {
        e.period = ev.target.value
        renderPreview()
      })
      desc.addEventListener('input', ev => {
        e.desc = ev.target.value
        renderPreview()
      })
      const remove = document.createElement('button')
      remove.className = 'remove-btn'
      remove.textContent = 'Remove'
      remove.addEventListener('click', () => {
        state.experience = state.experience.filter(x => x.id !== e.id)
        renderLists()
        renderPreview()
      })
      box.appendChild(title)
      box.appendChild(period)
      box.appendChild(desc)
      box.appendChild(remove)
      experienceList.appendChild(box)
    })



    projectList.innerHTML = ''
    state.projects.forEach(p => {
      const box = document.createElement('div')
      box.className = 'entry'
      const name = makeInput(p.name, 'Project name')
      const link = makeInput(p.link, 'Link (optional)')
      name.addEventListener('input', ev => {
        p.name = ev.target.value
        renderPreview()
      })
      link.addEventListener('input', ev => {
        p.link = ev.target.value
        renderPreview()
      })
      const remove = document.createElement('button')
      remove.className = 'remove-btn'
      remove.textContent = 'Remove'
      remove.addEventListener('click', () => {
        state.projects = state.projects.filter(x => x.id !== p.id)
        renderLists()
        renderPreview()
      })
      box.appendChild(name)
      box.appendChild(link)
      box.appendChild(remove)
      projectList.appendChild(box)
    })
  }



  fullNameInput.addEventListener('input', ev => {
    state.personal.name = ev.target.value
    renderPreview()
    clearError('err_fullName')
  })

  jobTitleInput.addEventListener('input', ev => {
    state.personal.title = ev.target.value
    renderPreview()
  })

  emailInput.addEventListener('input', ev => {
    state.personal.email = ev.target.value
    renderPreview()
    clearError('err_email')
  })

  phoneInput.addEventListener('input', ev => {
    state.personal.phone = ev.target.value
    renderPreview()
    clearError('err_phone')
  })

  summaryInput.addEventListener('input', ev => {
    state.personal.summary = ev.target.value
    renderPreview()
  })

  skillsInput && skillsInput.addEventListener('input', ev => {
    state.skills = ev.target.value
    renderPreview()
    clearError('err_skills')
  })



  function addEducation () {
    state.education.push({ id: uid(), school: '', degree: '' })
    renderLists()
  }

  function addExperience () {
    state.experience.push({ id: uid(), title: '', period: '', desc: '' })
    renderLists()
  }

  function addProject () {
    state.projects.push({ id: uid(), name: '', link: '' })
    renderLists()
  }



  addEdu.addEventListener('click', addEducation)
  addExp.addEventListener('click', addExperience)
  addProj.addEventListener('click', addProject)



  templateSelect.addEventListener('change', () => {
    preview.className = 'template ' + templateSelect.value
  })



  photoInput && photoInput.addEventListener('change', ev => {
    const f = ev.target.files[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      state.personal.photo = reader.result
      renderPreview()
      clearError('err_photo')
    }
    reader.onerror = () => {
      setError('err_photo', 'Could not read image file')
    }
    reader.readAsDataURL(f)
  })



  document.getElementById('resumeForm').addEventListener('submit', function (e) {
    e.preventDefault()
  })



  document.getElementById('resumeForm').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault()
      const focusable = Array.from(this.querySelectorAll('input, textarea, select, button')).filter(n => !n.disabled && n.type !== 'hidden')
      const idx = focusable.indexOf(e.target)
      if (idx > -1 && idx + 1 < focusable.length) {
        focusable[idx + 1].focus()
      }
    }
  })



  function setError (id, msg) {
    const el = document.getElementById(id)
    if (el) el.textContent = msg || ''
  }

  function clearError (id) {
    const el = document.getElementById(id)
    if (el) el.textContent = ''
  }



  function validateForm () {
    let ok = true

    if (!state.personal.name || !state.personal.name.trim()) {
      setError('err_fullName', 'Full name is required')
      ok = false
    }

    const email = state.personal.email || ''
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      setError('err_email', 'Please enter a valid email')
      ok = false
    }

    const phone = (state.personal.phone || '').replace(/\D/g, '')
    if (state.personal.phone && (phone.length < 7 || phone.length > 15)) {
      setError('err_phone', 'Enter a valid phone number')
      ok = false
    }

    const skillsList = (state.skills || '').split(',').map(s => s.trim()).filter(Boolean)
    if (!skillsList.length) {
      setError('err_skills', 'Add at least one skill')
      ok = false
    }

    return ok
  }



  function renderPreview () {

    document.getElementById('pv_name').textContent = state.personal.name || 'Your Name'
    document.getElementById('pv_title').textContent = state.personal.title || 'Your Title'
    document.getElementById('pv_email').textContent = state.personal.email || ''
    document.getElementById('pv_phone').textContent = state.personal.phone || ''
    document.getElementById('pv_summary').textContent = state.personal.summary || 'Short professional summary appears here.'



    const expArea = document.getElementById('pv_experience')
    expArea.innerHTML = ''
    state.experience.forEach(e => {
      const div = document.createElement('div')
      const h = document.createElement('div')
      h.textContent = e.title
      h.style.fontWeight = 700
      const p = document.createElement('div')
      p.textContent = (e.period || '') + (e.desc ? ' • ' + e.desc : '')
      div.appendChild(h)
      div.appendChild(p)
      expArea.appendChild(div)
    })



    const eduArea = document.getElementById('pv_education')
    eduArea.innerHTML = ''
    state.education.forEach(e => {
      const div = document.createElement('div')
      const h = document.createElement('div')
      h.textContent = e.school
      h.style.fontWeight = 700
      const p = document.createElement('div')
      p.textContent = e.degree || ''
      div.appendChild(h)
      div.appendChild(p)
      eduArea.appendChild(div)
    })



    const projArea = document.getElementById('pv_projects')
    projArea.innerHTML = ''
    state.projects.forEach(p => {
      const div = document.createElement('div')
      const h = document.createElement('div')
      h.textContent = p.name
      h.style.fontWeight = 700
      div.appendChild(h)
      if (p.link) {
        const a = document.createElement('a')
        a.href = p.link
        a.textContent = p.link
        a.target = '_blank'
        div.appendChild(a)
      }
      projArea.appendChild(div)
    })



    const skillsArea = document.getElementById('pv_skills')
    skillsArea.innerHTML = ''
    const list = (state.skills || '').split(',').map(s => s.trim()).filter(Boolean)
    list.forEach(s => {
      const sp = document.createElement('span')
      sp.className = 'pill'
      sp.textContent = s
      skillsArea.appendChild(sp)
    })



    const photo = document.getElementById('pv_photo')
    if (state.personal.photo) {
      photo.style.backgroundImage = 'url(' + state.personal.photo + ')'
    } else {
      photo.style.backgroundImage = ''
    }
  }



  downloadPdf.addEventListener('click', () => {
    if (!validateForm()) return
    const node = document.getElementById('preview')
    html2canvas(node, { scale: 2, useCORS: true, allowTaint: true }).then(canvas => {
      const imgData = canvas.toDataURL('image/png')
      const { jsPDF } = window.jspdf
      const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const scale = Math.min(pageWidth / imgWidth, pdf.internal.pageSize.getHeight() / imgHeight)
      const w = imgWidth * scale
      const h = imgHeight * scale
      pdf.addImage(imgData, 'PNG', (pageWidth - w) / 2, 20, w, h)
      pdf.save((state.personal.name || 'resume') + '.pdf')
    }).catch(err => {
      alert('Could not generate PDF: ' + (err && err.message ? err.message : err))
    })
  })



  printBtn.addEventListener('click', () => {
    if (!validateForm()) return
    const clone = document.getElementById('preview').cloneNode(true)
    const win = window.open('', '_blank')
    const styleHref = 'styles.css'
    win.document.write('<html><head><title>Print</title><link rel="stylesheet" href="' + styleHref + '"></head><body>')
    win.document.body && win.document.body.appendChild(clone)
    win.document.write('</body></html>')
    win.document.close()
    setTimeout(() => {
      win.focus()
      win.print()
      win.close()
    }, 700)
  })



  renderLists()
  renderPreview()

})()
