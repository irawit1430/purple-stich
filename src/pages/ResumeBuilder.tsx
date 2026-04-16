import { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { Download, FileText, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import AdPlaceholder from '@/components/AdPlaceholder';

interface Experience {
  id: string;
  title: string;
  company: string;
  date: string;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
}

export default function ResumeBuilder() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [summary, setSummary] = useState('');
  const [skills, setSkills] = useState('');
  
  const [experiences, setExperiences] = useState<Experience[]>([
    { id: '1', title: '', company: '', date: '', description: '' }
  ]);
  
  const [educations, setEducations] = useState<Education[]>([
    { id: '1', degree: '', school: '', year: '' }
  ]);

  const addExperience = () => {
    setExperiences([...experiences, { id: Date.now().toString(), title: '', company: '', date: '', description: '' }]);
  };

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
  };

  const addEducation = () => {
    setEducations([...educations, { id: Date.now().toString(), degree: '', school: '', year: '' }]);
  };

  const removeEducation = (id: string) => {
    setEducations(educations.filter(edu => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(educations.map(edu => edu.id === id ? { ...edu, [field]: value } : edu));
  };

  const generatePDF = () => {
    try {
      const doc = new jsPDF();
      let y = 20;
      const leftMargin = 20;
      const rightMargin = 190;
      const contentWidth = rightMargin - leftMargin;

      // Helper to add text and update Y
      const addText = (text: string, size: number, isBold: boolean = false, align: 'left' | 'center' = 'left') => {
        doc.setFontSize(size);
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        
        const lines = doc.splitTextToSize(text, contentWidth);
        
        if (align === 'center') {
          lines.forEach((line: string) => {
            const textWidth = doc.getStringUnitWidth(line) * size / doc.internal.scaleFactor;
            const x = (210 - textWidth) / 2;
            doc.text(line, x, y);
            y += size * 0.4;
          });
        } else {
          doc.text(lines, leftMargin, y);
          y += lines.length * size * 0.4;
        }
        y += 2; // spacing
      };

      // Header
      if (name) {
        addText(name, 24, true, 'center');
        y += 2;
      }
      
      const contactInfo = [email, phone].filter(Boolean).join(' | ');
      if (contactInfo) {
        addText(contactInfo, 10, false, 'center');
        y += 8;
      }

      // Summary
      if (summary) {
        addText('Professional Summary', 14, true);
        doc.line(leftMargin, y - 4, rightMargin, y - 4);
        addText(summary, 10);
        y += 6;
      }

      // Skills
      if (skills) {
        addText('Skills', 14, true);
        doc.line(leftMargin, y - 4, rightMargin, y - 4);
        addText(skills, 10);
        y += 6;
      }

      // Experience
      const validExperiences = experiences.filter(exp => exp.title || exp.company);
      if (validExperiences.length > 0) {
        addText('Experience', 14, true);
        doc.line(leftMargin, y - 4, rightMargin, y - 4);
        
        validExperiences.forEach(exp => {
          if (y > 270) { doc.addPage(); y = 20; }
          
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text(exp.title, leftMargin, y);
          
          if (exp.date) {
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            const dateWidth = doc.getStringUnitWidth(exp.date) * 10 / doc.internal.scaleFactor;
            doc.text(exp.date, rightMargin - dateWidth, y);
          }
          y += 5;
          
          if (exp.company) {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'italic');
            doc.text(exp.company, leftMargin, y);
            y += 5;
          }
          
          if (exp.description) {
            addText(exp.description, 10);
          }
          y += 4;
        });
      }

      // Education
      const validEducations = educations.filter(edu => edu.degree || edu.school);
      if (validEducations.length > 0) {
        if (y > 250) { doc.addPage(); y = 20; }
        
        addText('Education', 14, true);
        doc.line(leftMargin, y - 4, rightMargin, y - 4);
        
        validEducations.forEach(edu => {
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text(edu.degree, leftMargin, y);
          
          if (edu.year) {
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            const yearWidth = doc.getStringUnitWidth(edu.year) * 10 / doc.internal.scaleFactor;
            doc.text(edu.year, rightMargin - yearWidth, y);
          }
          y += 5;
          
          if (edu.school) {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'italic');
            doc.text(edu.school, leftMargin, y);
            y += 8;
          }
        });
      }

      doc.save(`${name ? name.replace(/\s+/g, '_') : 'My'}_Resume.pdf`);
      toast.success('Resume downloaded successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to generate resume');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">Free Resume Builder</h1>
        <p className="text-muted-foreground text-lg">
          Create a clean, professional, ATS-friendly resume in minutes.
        </p>
      </div>

      <div className="flex justify-center">
        <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="space-y-6">
          <Card className="bg-card border-border rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-semibold mb-4">Personal Details</h2>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 234 567 890" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Professional Summary</Label>
                <Textarea id="summary" value={summary} onChange={e => setSummary(e.target.value)} placeholder="A brief summary of your professional background..." rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input id="skills" value={skills} onChange={e => setSkills(e.target.value)} placeholder="JavaScript, React, Node.js" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Experience</h2>
                <Button variant="outline" size="sm" onClick={addExperience}><Plus className="w-4 h-4 mr-2" /> Add</Button>
              </div>
              
              {experiences.map((exp, index) => (
                <div key={exp.id} className="space-y-4 p-4 border border-border rounded-lg relative group">
                  {experiences.length > 1 && (
                    <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Job Title</Label>
                      <Input value={exp.title} onChange={e => updateExperience(exp.id, 'title', e.target.value)} placeholder="Software Engineer" />
                    </div>
                    <div className="space-y-2">
                      <Label>Company</Label>
                      <Input value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} placeholder="Tech Corp" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Date Range</Label>
                    <Input value={exp.date} onChange={e => updateExperience(exp.id, 'date', e.target.value)} placeholder="Jan 2020 - Present" />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea value={exp.description} onChange={e => updateExperience(exp.id, 'description', e.target.value)} placeholder="Developed web applications..." rows={3} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Education</h2>
                <Button variant="outline" size="sm" onClick={addEducation}><Plus className="w-4 h-4 mr-2" /> Add</Button>
              </div>
              
              {educations.map((edu, index) => (
                <div key={edu.id} className="space-y-4 p-4 border border-border rounded-lg relative group">
                  {educations.length > 1 && (
                    <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Degree</Label>
                      <Input value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} placeholder="B.S. Computer Science" />
                    </div>
                    <div className="space-y-2">
                      <Label>School</Label>
                      <Input value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)} placeholder="University Name" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <Input value={edu.year} onChange={e => updateEducation(edu.id, 'year', e.target.value)} placeholder="2016 - 2020" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Preview & Actions */}
        <div className="space-y-6 lg:sticky lg:top-24 h-fit">
          <Card className="bg-card border-border rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" /> Live Preview
              </h2>
              
              {/* Mini Preview */}
              <div className="aspect-[1/1.414] bg-white text-black p-4 rounded shadow-sm overflow-hidden text-[8px] leading-tight border border-border select-none">
                <div className="text-center mb-4">
                  <div className="text-sm font-bold uppercase">{name || 'Your Name'}</div>
                  <div className="text-[6px] text-gray-600">{[email, phone].filter(Boolean).join(' | ') || 'email@example.com | +1 234 567 890'}</div>
                </div>
                
                {summary && (
                  <div className="mb-3">
                    <div className="font-bold border-b border-gray-300 mb-1 uppercase">Professional Summary</div>
                    <div>{summary}</div>
                  </div>
                )}
                
                {skills && (
                  <div className="mb-3">
                    <div className="font-bold border-b border-gray-300 mb-1 uppercase">Skills</div>
                    <div>{skills}</div>
                  </div>
                )}
                
                {experiences.some(e => e.title || e.company) && (
                  <div className="mb-3">
                    <div className="font-bold border-b border-gray-300 mb-1 uppercase">Experience</div>
                    {experiences.map(exp => (
                      <div key={exp.id} className="mb-2">
                        <div className="flex justify-between font-bold">
                          <span>{exp.title || 'Job Title'}</span>
                          <span className="font-normal">{exp.date || 'Date'}</span>
                        </div>
                        <div className="italic text-gray-700">{exp.company || 'Company'}</div>
                        <div className="mt-0.5 whitespace-pre-wrap">{exp.description}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                {educations.some(e => e.degree || e.school) && (
                  <div className="mb-3">
                    <div className="font-bold border-b border-gray-300 mb-1 uppercase">Education</div>
                    {educations.map(edu => (
                      <div key={edu.id} className="mb-1">
                        <div className="flex justify-between font-bold">
                          <span>{edu.degree || 'Degree'}</span>
                          <span className="font-normal">{edu.year || 'Year'}</span>
                        </div>
                        <div className="italic text-gray-700">{edu.school || 'School'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button 
                onClick={generatePDF} 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                size="lg"
              >
                <Download className="w-4 h-4 mr-2" /> Download PDF
              </Button>
            </CardContent>
          </Card>
          
          <AdPlaceholder type="square" className="h-[300px] bg-muted border-dashed border-border" />
        </div>
      </div>
    </div>
  );
}
