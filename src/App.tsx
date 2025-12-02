import React, { useState, useMemo } from 'react';
import { 
  User as UserIcon,
  MapPin,
  Link as LinkIcon,
  Shield,
  HelpCircle,
  Star,
  LogOut,
  ChevronRight,
  ChevronDown,
  Mail,
  Lock,
  ArrowLeft,
  Loader2,
  Home,
  Wallet,
  X,
  Search,
  Check,
  Instagram,
  Eye,
  EyeOff
} from 'lucide-react';

// --- ÍCONES PERSONALIZADOS (SVGs) ---

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"/>
  </svg>
);

// --- INTERFACES & TYPES ---

interface MenuItemProps {
  icon: React.ElementType;
  label: string;
  border?: boolean;
  onClick?: () => void;
  rightIcon?: React.ElementType;
}

interface MenuItemSimpleProps {
  icon: React.ElementType;
  label: string;
  textClass?: string;
  iconClass?: string;
  className?: string;
  onClick?: () => void;
}

// Estados possíveis de navegação
type ViewState = 'account' | 'address' | 'personal_data' | 'integrations' | 'change_email' | 'change_password';

// --- LISTA DE INTERESSES (MOCK) ---
const INTERESTS_LIST = [
  "Educação", "Empreendedorismo", "Fitness", "Feminismo", "Esportes", "Cultura", 
  "Séries / Filmes", "Casa", "Negócios", "Arte e Criatividade", "Entretenimento", 
  "Estilo de Vida", "Beleza", "Moda", "Comida", "Viagem", "Pets", "Bebidas", 
  "Música", "Humor", "Cultura LGBTQIA+", "Acessibilidade e Inclusão", "Atletismo", 
  "Tatuagens e Piercings", "Podcasts", "Carros e Motocicletas", "Notícias", "Ciência", 
  "Casamento", "Treinadores e Coaches", "Cannabis", "Religião", "Churrasco", "Diversos", 
  "Música Eletrônica"
];

// --- COMPONENTES AUXILIARES ---

const MenuItem: React.FC<MenuItemProps> = ({ icon: Icon, label, border = true, onClick, rightIcon: RightIcon = ChevronRight }) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 transition-colors active:bg-slate-100 ${border ? 'border-b border-slate-100' : ''}`}
  >
    <div className="flex items-center gap-4">
      <Icon className="w-5 h-5 text-slate-800" />
      <span className="text-slate-700 font-medium text-sm">{label}</span>
    </div>
    <RightIcon className="w-4 h-4 text-slate-400 transition-transform duration-200" />
  </div>
);

const MenuItemSimple: React.FC<MenuItemSimpleProps> = ({ icon: Icon, label, textClass = "text-slate-700", iconClass = "text-slate-800", className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center justify-between py-3 px-2 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors ${className}`}
  >
    <div className="flex items-center gap-4">
      <Icon className={`w-5 h-5 ${iconClass}`} />
      <span className={`font-medium text-sm ${textClass}`}>{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-400" />
  </div>
);

// --- MODAL: SELEÇÃO DE INTERESSES ---
interface InterestsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSelected: string[];
  onSave: (selected: string[]) => void;
}

const InterestsModal: React.FC<InterestsModalProps> = ({ isOpen, onClose, initialSelected, onSave }) => {
  const [search, setSearch] = useState('');
  const [tempSelected, setTempSelected] = useState<string[]>(initialSelected);

  React.useEffect(() => {
    if (isOpen) setTempSelected(initialSelected);
  }, [isOpen, initialSelected]);

  const filteredInterests = useMemo(() => {
    return INTERESTS_LIST.filter(item => 
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const toggleInterest = (interest: string) => {
    setTempSelected(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md h-[85vh] sm:h-[600px] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Adicionar interesses</h2>
          <button onClick={() => setTempSelected([])} className="text-red-500 text-sm font-medium hover:text-red-600">Limpar</button>
        </div>
        <div className="px-6 py-4">
          <p className="text-gray-500 text-sm mb-4">Pesquise por interesses chaves e selecione os itens que desejar</p>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Pesquise por palavras-chaves"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-4">
          <div className="flex flex-wrap gap-2">
            {filteredInterests.map(interest => {
              const isSelected = tempSelected.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 
                    ${isSelected ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm' : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'}`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>
        <div className="p-6 border-t border-gray-100 bg-white rounded-b-3xl space-y-3">
          <button onClick={() => onClose()} className="w-full py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition-colors">Cancelar</button>
          <button onClick={() => { onSave(tempSelected); onClose(); }} className="w-full py-3 bg-blue-900 text-white rounded-lg font-medium hover:bg-blue-800 transition-colors shadow-lg shadow-blue-200">Salvar alterações</button>
        </div>
      </div>
    </div>
  );
};

// --- TELA: ALTERAR SENHA ---
interface ChangePasswordViewProps {
  onBack: () => void;
}

const ChangePasswordView: React.FC<ChangePasswordViewProps> = ({ onBack }) => {
  const MOCK_OLD_PASSWORD: string = "senhaantiga123";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const isLengthValid = newPassword.length >= 6;
  const isDifferentFromOld = newPassword !== MOCK_OLD_PASSWORD;
  const passwordsMatch = newPassword === confirmPassword;
  const isNotEmpty = newPassword !== "";
  const isButtonEnabled = isNotEmpty && isLengthValid && isDifferentFromOld && passwordsMatch;

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors relative z-10 mb-4"><ArrowLeft size={20} /><span className="text-sm font-medium">Voltar</span></button>
        <h1 className="text-white text-2xl font-semibold relative z-10">Alterar senha</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 relative z-10 px-6 pt-10 pb-8 overflow-y-auto shadow-inner flex flex-col justify-between">
        <div className="space-y-6">
          <p className="text-gray-600 text-sm leading-relaxed">Defina uma nova senha para sua conta no aplicativo. A senha escolhida deve ter, pelo menos, 6 caracteres</p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nova senha</label>
            <div className="relative">
              <input type={showNewPass ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Digite sua senha aqui" className="w-full px-4 py-3.5 pr-12 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-700 text-sm transition-all" />
              <button onClick={() => setShowNewPass(!showNewPass)} className="absolute right-4 top-3.5 text-gray-400 hover:text-indigo-600 transition-colors">{showNewPass ? <Eye size={20} /> : <EyeOff size={20} />}</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirme sua nova senha</label>
            <div className="relative">
              <input type={showConfirmPass ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Digite sua senha novamente" className={`w-full px-4 py-3.5 pr-12 bg-white border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm transition-all ${!passwordsMatch && confirmPassword !== "" ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-500'}`} />
              <button onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-4 top-3.5 text-gray-400 hover:text-indigo-600 transition-colors">{showConfirmPass ? <Eye size={20} /> : <EyeOff size={20} />}</button>
            </div>
            {!passwordsMatch && confirmPassword !== "" && (<p className="text-xs text-red-500 mt-1 ml-1">As senhas não coincidem.</p>)}
            {!isDifferentFromOld && newPassword !== "" && newPassword.length >= 6 && (<p className="text-xs text-red-500 mt-1 ml-1">A nova senha não pode ser igual à antiga.</p>)}
          </div>
        </div>
        <div className="mt-auto pt-8"><button disabled={!isButtonEnabled} className={`w-full py-4 rounded-lg font-medium text-sm transition-all duration-300 shadow-md ${isButtonEnabled ? 'bg-gray-600 hover:bg-gray-700 text-white shadow-gray-300 transform active:scale-95' : 'bg-gray-400 text-white cursor-not-allowed opacity-80'}`}>Alterar senha</button></div>
      </div>
    </div>
  );
};

// --- TELA: ALTERAR EMAIL ---
interface ChangeEmailViewProps {
  onBack: () => void;
}

const ChangeEmailView: React.FC<ChangeEmailViewProps> = ({ onBack }) => {
  const currentEmail: string = "piyimim333@docsfy.com"; 
  const [newEmail, setNewEmail] = useState("");
  const isButtonEnabled = newEmail.trim() !== "" && newEmail !== currentEmail;

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors relative z-10 mb-4"><ArrowLeft size={20} /><span className="text-sm font-medium">Voltar</span></button>
        <h1 className="text-white text-2xl font-semibold relative z-10">Alterar e-mail</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 relative z-10 px-6 pt-10 pb-8 overflow-y-auto shadow-inner flex flex-col justify-between">
        <div className="space-y-6">
          <p className="text-gray-600 text-sm">Altere o seu e-mail utilizado no aplicativo</p>
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Endereço de e-mail atual</label><div className="bg-gray-100 border border-gray-200 rounded-lg px-4 py-3.5 text-gray-600 text-sm">{currentEmail}</div></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Insira o novo endereço de e-mail</label><input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Digite seu email aqui" className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-700 text-sm transition-all" /></div>
        </div>
        <div className="mt-auto pt-8"><button disabled={!isButtonEnabled} className={`w-full py-4 rounded-lg font-medium text-sm transition-all duration-300 shadow-md ${isButtonEnabled ? 'bg-gray-600 hover:bg-gray-700 text-white shadow-gray-300 transform active:scale-95' : 'bg-gray-400 text-white cursor-not-allowed opacity-80'}`}>Confirmar</button></div>
      </div>
    </div>
  );
};

// --- TELA: INTEGRAÇÕES ---
interface IntegrationsViewProps {
  onBack: () => void;
}

const IntegrationsView: React.FC<IntegrationsViewProps> = ({ onBack }) => {
  const [allowPrivateMetrics, setAllowPrivateMetrics] = useState(false);

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors relative z-10 mb-4"><ArrowLeft size={20} /><span className="text-sm font-medium">Voltar</span></button>
        <h1 className="text-white text-2xl font-semibold relative z-10">Integrações</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 relative z-10 px-6 pt-8 pb-8 overflow-y-auto shadow-inner">
        <p className="text-gray-500 text-sm mb-6 leading-relaxed">
          A integração das redes sociais é necessária para que as métricas das suas postagens sejam capturadas e contabilizadas.
        </p>
        <div className="space-y-6 pb-20">
          <div className="border border-indigo-200 rounded-2xl p-5 bg-white shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="font-bold text-gray-800 text-lg">@evolutioncar_pi</span>
              <div className="flex items-center gap-2 text-gray-700"><Instagram size={20} /><span className="text-sm font-medium">Instagram</span></div>
            </div>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">Seu Instagram já foi informado no processo de criação da sua conta, já estamos capturando suas métricas públicas</p>
            <div className="border-t border-gray-100 pt-5">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-gray-800">Permitir capturas de métricas Privadas</h3>
                <button onClick={() => setAllowPrivateMetrics(!allowPrivateMetrics)} className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${allowPrivateMetrics ? 'bg-indigo-600' : 'bg-gray-200'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${allowPrivateMetrics ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
              <p className="text-gray-500 text-sm pr-10">Métricas de visualizações de story, compartilhamento e salvamento dos posts</p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-2xl p-5 bg-white shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="font-bold text-gray-800 text-lg">Integre sua conta</span>
              <div className="flex items-center gap-2 text-gray-700"><TiktokIcon className="w-5 h-5" /><span className="text-sm font-medium">TikTok</span></div>
            </div>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">Integre o seu Tiktok para capturar as métricas das suas postagens</p>
            <button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-medium py-3 rounded-lg transition-colors shadow-md active:scale-95 transform duration-150">Integrar Tiktok</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- TELA: PERSONAL DATA ---
interface PersonalDataViewProps {
  onBack: () => void;
}

const PersonalDataView: React.FC<PersonalDataViewProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    fullName: 'Stev', surname: 'rocha', instagram: 'stevisonr_', phone: '27981254430', gender: 'Masculine', cpf: '12754950770', about: 'Gosto de jogos, praia e atividade física.'
  });
  const [interests, setInterests] = useState<string[]>(['Arte e Criatividade', 'Animais Exóticos e Vida Selvagem', 'Agricultura', 'Acessibilidade e Inclusão']);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (field: string, value: string) => { setFormData(prev => ({ ...prev, [field]: value })); };

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors relative z-10 mb-4"><ArrowLeft size={20} /><span className="text-sm font-medium">Voltar</span></button>
        <h1 className="text-white text-2xl font-semibold relative z-10">Personal data</h1>
      </div>
      
      {/* Container principal de dados pessoais */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 relative z-20 shadow-inner overflow-hidden">
        <div className="h-full overflow-y-auto px-6 pt-8 pb-8">
          <p className="text-gray-500 text-xs mb-6 text-center">Review or update the personal information you entered when registering your account in the app.</p>
          <div className="space-y-5 pb-20">
            <div><label className="block text-xs font-bold text-gray-800 mb-1">Full Name<span className="text-red-500">*</span></label><input type="text" value={formData.fullName} onChange={(e) => handleInputChange('fullName', e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm" /></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">Surname<span className="text-red-500">*</span></label><input type="text" value={formData.surname} onChange={(e) => handleInputChange('surname', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm" /></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">Instagram username<span className="text-red-500">*</span></label><div className="flex gap-2"><input type="text" value={formData.instagram} onChange={(e) => handleInputChange('instagram', e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm" /><button className="bg-gray-500 text-white px-4 rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors">Confirm</button></div></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">Cell phone<span className="text-red-500">*</span></label><input type="text" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm" /></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">Gender<span className="text-red-500">*</span></label><div className="relative"><select value={formData.gender} onChange={(e) => handleInputChange('gender', e.target.value)} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm appearance-none cursor-pointer"><option>Masculine</option><option>Feminine</option><option>Other</option></select><ChevronDown className="absolute right-3 top-3.5 text-gray-400 w-4 h-4 pointer-events-none" /></div></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">CPF</label><input type="text" value={formData.cpf} disabled className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-500 text-sm cursor-not-allowed" /></div>
            <div><label className="block text-xs font-bold text-gray-800 mb-1">About you</label><textarea value={formData.about} onChange={(e) => handleInputChange('about', e.target.value)} rows={4} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700 text-sm resize-none" /></div>
            <div>
              <div className="flex justify-between items-center mb-2"><label className="block text-xs font-bold text-gray-800">Interests</label><button onClick={() => setIsModalOpen(true)} className="text-blue-700 text-xs font-bold hover:underline flex items-center gap-1">Add interests +</button></div>
              <div className="flex flex-wrap gap-2">{interests.map((interest) => (<span key={interest} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-blue-800 text-blue-900 bg-white">{interest}</span>))}</div>
            </div>
            <button className="w-full bg-gray-600 text-white font-medium py-3.5 rounded-lg hover:bg-gray-700 transition-colors shadow-lg mt-8">Save changes</button>
          </div>
        </div>
      </div>
      <InterestsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} initialSelected={interests} onSave={(selected) => setInterests(selected)} />
    </div>
  );
};

// --- TELA: ADDRESS ---
interface AddressViewProps {
  onBack: () => void;
}

const AddressView: React.FC<AddressViewProps> = ({ onBack }) => {
  const [cep, setCep] = useState('');
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({ street: '', neighborhood: '', city: '', state: '', number: '', complement: '' });
  const [lockedFields, setLockedFields] = useState<{ [key: string]: boolean }>({});

  const isFormValid = cep.length >= 8 && address.street.trim() !== '' && address.neighborhood.trim() !== '' && address.city.trim() !== '' && address.state.trim() !== '' && address.number.trim() !== '';

  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); 
    if (value.length > 5) value = value.replace(/^(\d{5})(\d)/, '$1-$2');
    setCep(value);
    if (value.replace('-', '').length === 8) { searchCep(value.replace('-', '')); }
  };

  const searchCep = async (cepValue: string) => {
    setLoading(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepValue}/json/`);
      const data = await response.json();
      if (data.erro) { alert('CEP não encontrado!'); setLockedFields({}); return; }
      setAddress(prev => ({ ...prev, street: data.logradouro || '', neighborhood: data.bairro || '', city: data.localidade || '', state: data.uf || '', complement: '', number: '' }));
      setLockedFields({ street: !!data.logradouro, neighborhood: !!data.bairro, city: !!data.localidade, state: !!data.uf });
    } catch (error) { console.error("Erro ao buscar CEP", error); } finally { setLoading(false); }
  };

  const handleInputChange = (field: string, value: string) => { setAddress(prev => ({ ...prev, [field]: value })); };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors relative z-10 mb-4"><ArrowLeft size={20} /><span className="text-sm font-medium">Voltar</span></button>
        <h1 className="text-white text-2xl font-semibold relative z-10">Address</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 relative z-20 px-6 pt-8 pb-8 overflow-y-auto shadow-inner">
        <p className="text-gray-500 text-sm mb-6">Review or update your home address.</p>
        <div className="space-y-5 pb-20">
          <div><label className="block text-sm font-bold text-gray-800 mb-1">ZIP code</label><div className="relative"><input type="text" value={cep} onChange={handleCepChange} maxLength={9} placeholder="00000-000" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-gray-700" />{loading && (<div className="absolute right-3 top-3.5 animate-spin text-indigo-600"><Loader2 size={20} /></div>)}</div></div>
          <div><label className="block text-sm font-bold text-gray-800 mb-1">Street</label><input type="text" value={address.street} onChange={(e) => handleInputChange('street', e.target.value)} disabled={lockedFields.street} placeholder="Street name" className={`w-full px-4 py-3 border border-gray-200 rounded-lg outline-none transition-all ${lockedFields.street ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500'}`} /></div>
          <div><label className="block text-sm font-bold text-gray-800 mb-1">Neighborhood</label><input type="text" value={address.neighborhood} onChange={(e) => handleInputChange('neighborhood', e.target.value)} disabled={lockedFields.neighborhood} className={`w-full px-4 py-3 border border-gray-200 rounded-lg outline-none transition-all ${lockedFields.neighborhood ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500'}`} /></div>
          <div className="grid grid-cols-3 gap-4"><div className="col-span-2"><label className="block text-sm font-bold text-gray-800 mb-1">City</label><input type="text" value={address.city} onChange={(e) => handleInputChange('city', e.target.value)} disabled={lockedFields.city} className={`w-full px-4 py-3 border border-gray-200 rounded-lg outline-none transition-all ${lockedFields.city ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500'}`} /></div><div><label className="block text-sm font-bold text-gray-800 mb-1">State</label><input type="text" value={address.state} onChange={(e) => handleInputChange('state', e.target.value)} disabled={lockedFields.state} className={`w-full px-4 py-3 border border-gray-200 rounded-lg outline-none transition-all ${lockedFields.state ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500'}`} /></div></div>
          <div><label className="block text-sm font-bold text-gray-800 mb-1">No.</label><input type="text" value={address.number} onChange={(e) => handleInputChange('number', e.target.value)} placeholder="Enter your number" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-gray-700" /></div>
          <div><label className="block text-sm font-bold text-gray-800 mb-1">Complement</label><input type="text" value={address.complement} onChange={(e) => handleInputChange('complement', e.target.value)} placeholder="Apartment, suite, etc." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-gray-700" /></div>
          <button disabled={!isFormValid} className={`w-full mt-4 font-medium py-3.5 rounded-lg transition-all duration-300 shadow-lg transform ${isFormValid ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-indigo-200' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>Save changes</button>
        </div>
      </div>
    </div>
  );
};

// --- TELA: ACCOUNT (MAIN) ---
interface AccountViewProps {
  onNavigate: (view: ViewState) => void;
}

const AccountView: React.FC<AccountViewProps> = ({ onNavigate }) => {
  const [securityOpen, setSecurityOpen] = useState(false);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-red-900 p-6 pt-12 pb-12 relative flex-shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <h1 className="text-white text-2xl font-semibold relative z-10 mt-2">Account</h1>
      </div>
      <div className="flex-1 bg-white rounded-t-3xl -mt-12 relative z-20 px-6 pt-4 pb-24 overflow-y-auto shadow-inner">
        <div className="flex items-center gap-4 mb-8 mt-2">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Stev</h2>
        </div>
        <div className="bg-slate-50 rounded-xl overflow-hidden mb-6 transition-all duration-300 border border-slate-100">
          <MenuItem icon={UserIcon} label="Personal data" onClick={() => onNavigate('personal_data')} />
          <MenuItem icon={MapPin} label="Address" onClick={() => onNavigate('address')} />
          <MenuItem icon={LinkIcon} label="Integrations" onClick={() => onNavigate('integrations')} />
          
          <div>
            <MenuItem icon={Shield} label="Security" border={!securityOpen} onClick={() => setSecurityOpen(!securityOpen)} rightIcon={securityOpen ? ChevronDown : ChevronRight} />
            {securityOpen && (
              <div className="bg-slate-100/50 border-t border-slate-100 animate-in fade-in slide-in-from-top-1 duration-200">
                <MenuItemSimple 
                  icon={Mail} 
                  label="Alterar Email" 
                  textClass="text-slate-600" 
                  className="pl-12 bg-slate-50/50" 
                  onClick={() => onNavigate('change_email')} 
                />
                <MenuItemSimple 
                  icon={Lock} 
                  label="Alterar Senha" 
                  textClass="text-slate-600" 
                  className="pl-12 bg-slate-50/50"
                  onClick={() => onNavigate('change_password')}
                />
              </div>
            )}
          </div>
        </div>
        <div className="mb-6">
          <MenuItemSimple icon={HelpCircle} label="Help" />
          <MenuItemSimple icon={Star} label="Rate the App" />
          <MenuItemSimple icon={LogOut} label="Sign out" textClass="text-red-500" iconClass="text-red-500" />
        </div>
        <div className="text-center mb-8"><button className="text-red-500 font-medium text-sm hover:underline">Deactivate Account</button></div>
        <div className="mb-8">
          <div className="relative border border-gray-300 rounded-lg bg-white">
            <select className="w-full appearance-none p-3 pl-4 pr-10 text-gray-700 bg-transparent outline-none cursor-pointer"><option>English</option><option>Português</option><option>Español</option></select>
            <ChevronDown className="absolute right-3 top-3.5 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg p-3 flex justify-between items-center shadow-sm mb-4 bg-indigo-50"><span className="text-indigo-600 text-sm font-medium">Use the app for better experience</span><button className="text-indigo-400 hover:text-indigo-600"><X size={16} /></button></div>
      </div>
      <div className="bg-white border-t border-gray-100 p-2 flex justify-around items-center fixed bottom-0 w-full z-50 pb-4 shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col items-center gap-1 text-indigo-600"><Home size={24} /><span className="text-[10px] font-medium">Home</span></div>
        <div className="flex flex-col items-center gap-1 text-gray-400"><Wallet size={24} /><span className="text-[10px] font-medium">Wallet</span></div>
      </div>
    </div>
  );
};

// --- APP COMPONENT ---

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('account');

  return (
    <div className="h-screen w-full bg-white overflow-hidden font-sans">
      {currentView === 'account' && <AccountView onNavigate={setCurrentView} />}
      {currentView === 'address' && <AddressView onBack={() => setCurrentView('account')} />}
      {currentView === 'personal_data' && <PersonalDataView onBack={() => setCurrentView('account')} />}
      {currentView === 'integrations' && <IntegrationsView onBack={() => setCurrentView('account')} />}
      {currentView === 'change_email' && <ChangeEmailView onBack={() => setCurrentView('account')} />}
      {currentView === 'change_password' && <ChangePasswordView onBack={() => setCurrentView('account')} />}
    </div>
  );
}