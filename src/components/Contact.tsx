import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Info,
  Loader2,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SERVICE_SELECT_OPTIONS } from '../data/siteContent';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  preselectedService: string;
}

interface QuoteFormData {
  nome: string;
  telefone: string;
  modeloVeiculo: string;
  anoVeiculo: string;
  servico: string;
  descricao: string;
}

type FormField = keyof QuoteFormData;
type FormErrors = Partial<Record<FormField, string>>;

const INITIAL_FORM: QuoteFormData = {
  nome: '',
  telefone: '',
  modeloVeiculo: '',
  anoVeiculo: '',
  servico: '',
  descricao: '',
};

const CURRENT_YEAR = new Date().getFullYear();

function formatBrazilianPhone(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function validateField(field: FormField, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'nome':
      if (!trimmed) return 'Informe seu nome.';
      if (trimmed.length < 2) return 'Informe um nome válido com ao menos 2 caracteres.';
      return undefined;

    case 'telefone': {
      const digits = value.replace(/\D/g, '');
      if (!digits) return 'Informe um número de telefone ou WhatsApp.';
      if (digits.length < 10 || digits.length > 11) {
        return 'Informe um DDD e número válidos (10 ou 11 dígitos).';
      }
      return undefined;
    }

    case 'modeloVeiculo':
      if (!trimmed) return 'Informe o modelo do veículo.';
      if (trimmed.length < 2) return 'Informe o modelo completo (ex.: Honda Civic, VW Polo).';
      return undefined;

    case 'anoVeiculo': {
      if (!trimmed) return 'Informe o ano do veículo.';
      if (!/^\d{4}$/.test(trimmed)) return 'Informe o ano com 4 dígitos (ex.: 2020).';
      const numericYear = Number(trimmed);
      if (numericYear < 1950 || numericYear > CURRENT_YEAR + 1) {
        return `Informe um ano válido entre 1950 e ${CURRENT_YEAR + 1}.`;
      }
      return undefined;
    }

    case 'servico':
      if (!trimmed) return 'Selecione o serviço desejado.';
      return undefined;

    case 'descricao':
      if (!trimmed) return 'Descreva brevemente o problema ou a necessidade de revisão.';
      if (trimmed.length < 10) {
        return 'Forneça um pouco mais de detalhe (mínimo de 10 caracteres).';
      }
      return undefined;

    default:
      return undefined;
  }
}

function validateForm(data: QuoteFormData): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(data) as FormField[]).forEach((field) => {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

export function Contact({ preselectedService }: ContactProps) {
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setSubmittedData(null);
    setFormData((prev) => ({ ...prev, servico: preselectedService }));
    setErrors((prev) => ({ ...prev, servico: undefined }));
  }, [preselectedService]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as FormField;

    let nextValue = value;
    if (field === 'telefone') {
      nextValue = formatBrazilianPhone(value);
    } else if (field === 'anoVeiculo') {
      nextValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData((prev) => ({ ...prev, [field]: nextValue }));

    if (touched[field]) {
      const error = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleBlur = (field: FormField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({
      nome: true,
      telefone: true,
      modeloVeiculo: true,
      anoVeiculo: true,
      servico: true,
      descricao: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0] as FormField;
      const element = document.getElementById(`campo-${firstErrorField}`);
      element?.focus();
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
    }, 450);
  };

  const handleResetSimulation = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  const baseInputClasses =
    'mt-1.5 block w-full rounded-md border bg-graphite-950 px-3.5 py-2.5 text-sm text-[#F4F5F7] placeholder-[#6B7280] transition-colors focus:border-accent-500 focus:outline-none';

  return (
    <section
      id="contato"
      className="border-b border-graphite-800 bg-graphite-950 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="06 // Contato e orçamento"
              title="Solicite uma avaliação para o seu veículo"
              description="Preencha os dados do carro e descreva o que você observou. Este formulário demonstra o fluxo completo de solicitação de orçamento com validação e retorno imediato."
            />

            <div className="mt-8 space-y-4">
              <div className="rounded-lg border border-graphite-800 bg-graphite-900/75 p-5">
                <div className="flex items-center gap-2.5">
                  <ClipboardList
                    className="h-5 w-5 text-accent-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                    O que agiliza a pré-avaliação
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#A8B0BC]">
                  <li className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                      aria-hidden="true"
                    />
                    <span>Informar modelo e ano corretos do veículo.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                      aria-hidden="true"
                    />
                    <span>
                      Relatar ruídos, luzes acesas no painel ou revisões pendentes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                      aria-hidden="true"
                    />
                    <span>
                      Indicar o serviço principal para direcionamento da inspeção.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-accent-500/35 bg-accent-500/8 p-5">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-semibold tracking-wide text-[#F4F5F7] uppercase">
                      Ambiente de demonstração
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#CBD2DC]">
                      A Oficina Vértice é uma empresa fictícia. Por esse motivo,
                      este site não exibe telefone real, endereço físico, e-mail
                      comercial ou link ativo de WhatsApp. O envio do formulário é
                      simulado apenas para demonstração funcional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-graphite-800 bg-graphite-900 p-6 sm:p-8">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-500/15 text-accent-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-xs tracking-[0.14em] text-accent-400 uppercase">
                        Simulação concluída
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F5F7]">
                        Solicitação registrada em modo demonstrativo
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-md border border-accent-500/40 bg-graphite-950 p-4 text-sm leading-relaxed text-[#E5E7EB]">
                    <strong>Aviso importante:</strong> este site é uma demonstração
                    de portfólio para uma oficina mecânica fictícia.{' '}
                    <strong>
                      Os dados informados não foram enviados para nenhuma oficina
                      real
                    </strong>{' '}
                    e não ficam armazenados em servidor.
                  </div>

                  <dl className="grid grid-cols-1 gap-3 rounded-md border border-graphite-800 bg-graphite-950/75 p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] text-[#9CA3AF] uppercase">
                        Nome
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F4F5F7]">
                        {submittedData.nome}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#9CA3AF] uppercase">
                        Telefone / WhatsApp
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F4F5F7]">
                        {submittedData.telefone}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#9CA3AF] uppercase">
                        Veículo
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F4F5F7]">
                        {submittedData.modeloVeiculo} ({submittedData.anoVeiculo})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#9CA3AF] uppercase">
                        Serviço desejado
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#F4F5F7]">
                        {submittedData.servico}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[11px] text-[#9CA3AF] uppercase">
                        Descrição informada
                      </dt>
                      <dd className="mt-0.5 whitespace-pre-line text-[#CBD2DC]">
                        {submittedData.descricao}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleResetSimulation}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-graphite-700 bg-graphite-950 px-5 py-2.5 text-sm font-semibold text-[#F4F5F7] transition-colors hover:border-graphite-600 hover:bg-graphite-800"
                  >
                    <RotateCcw className="h-4 w-4 text-accent-400" aria-hidden="true" />
                    Fazer nova simulação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-graphite-800 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                        Formulário de solicitação de orçamento
                      </h3>
                      <p className="mt-1 text-xs text-[#9CA3AF]">
                        Todos os campos marcados com * são obrigatórios.
                      </p>
                    </div>
                    <span className="rounded-sm border border-graphite-700 bg-graphite-950 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-accent-400 uppercase">
                      Envio simulado
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="campo-nome"
                        className="block text-sm font-medium text-[#E5E7EB]"
                      >
                        Nome <span className="text-accent-500">*</span>
                      </label>
                      <input
                        id="campo-nome"
                        name="nome"
                        type="text"
                        autoComplete="name"
                        placeholder="Seu nome completo"
                        value={formData.nome}
                        onChange={handleChange}
                        onBlur={() => handleBlur('nome')}
                        aria-invalid={Boolean(errors.nome)}
                        aria-describedby={errors.nome ? 'erro-nome' : undefined}
                        className={`${baseInputClasses} ${
                          errors.nome ? 'border-red-400' : 'border-graphite-700'
                        }`}
                      />
                      {errors.nome && (
                        <p
                          id="erro-nome"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.nome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="campo-telefone"
                        className="block text-sm font-medium text-[#E5E7EB]"
                      >
                        Telefone / WhatsApp <span className="text-accent-500">*</span>
                      </label>
                      <input
                        id="campo-telefone"
                        name="telefone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="numeric"
                        placeholder="(00) 00000-0000"
                        value={formData.telefone}
                        onChange={handleChange}
                        onBlur={() => handleBlur('telefone')}
                        aria-invalid={Boolean(errors.telefone)}
                        aria-describedby={errors.telefone ? 'erro-telefone' : undefined}
                        className={`${baseInputClasses} ${
                          errors.telefone ? 'border-red-400' : 'border-graphite-700'
                        }`}
                      />
                      {errors.telefone && (
                        <p
                          id="erro-telefone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.telefone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="campo-modeloVeiculo"
                        className="block text-sm font-medium text-[#E5E7EB]"
                      >
                        Modelo do veículo <span className="text-accent-500">*</span>
                      </label>
                      <input
                        id="campo-modeloVeiculo"
                        name="modeloVeiculo"
                        type="text"
                        placeholder="Ex.: Honda Civic, VW Polo, Toyota Corolla"
                        value={formData.modeloVeiculo}
                        onChange={handleChange}
                        onBlur={() => handleBlur('modeloVeiculo')}
                        aria-invalid={Boolean(errors.modeloVeiculo)}
                        aria-describedby={
                          errors.modeloVeiculo ? 'erro-modeloVeiculo' : undefined
                        }
                        className={`${baseInputClasses} ${
                          errors.modeloVeiculo ? 'border-red-400' : 'border-graphite-700'
                        }`}
                      />
                      {errors.modeloVeiculo && (
                        <p
                          id="erro-modeloVeiculo"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.modeloVeiculo}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="campo-anoVeiculo"
                        className="block text-sm font-medium text-[#E5E7EB]"
                      >
                        Ano do veículo <span className="text-accent-500">*</span>
                      </label>
                      <input
                        id="campo-anoVeiculo"
                        name="anoVeiculo"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="Ex.: 2021"
                        value={formData.anoVeiculo}
                        onChange={handleChange}
                        onBlur={() => handleBlur('anoVeiculo')}
                        aria-invalid={Boolean(errors.anoVeiculo)}
                        aria-describedby={
                          errors.anoVeiculo ? 'erro-anoVeiculo' : undefined
                        }
                        className={`${baseInputClasses} ${
                          errors.anoVeiculo ? 'border-red-400' : 'border-graphite-700'
                        }`}
                      />
                      {errors.anoVeiculo && (
                        <p
                          id="erro-anoVeiculo"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.anoVeiculo}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="campo-servico"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Serviço desejado <span className="text-accent-500">*</span>
                    </label>
                    <select
                      id="campo-servico"
                      name="servico"
                      value={formData.servico}
                      onChange={handleChange}
                      onBlur={() => handleBlur('servico')}
                      aria-invalid={Boolean(errors.servico)}
                      aria-describedby={errors.servico ? 'erro-servico' : undefined}
                      className={`${baseInputClasses} ${
                        errors.servico ? 'border-red-400' : 'border-graphite-700'
                      }`}
                    >
                      <option value="">Selecione um serviço</option>
                      {SERVICE_SELECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.servico && (
                      <p
                        id="erro-servico"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.servico}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="campo-descricao"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Descrição do problema <span className="text-accent-500">*</span>
                    </label>
                    <textarea
                      id="campo-descricao"
                      name="descricao"
                      rows={4}
                      placeholder="Conte brevemente o serviço desejado ou os sinais notados no veículo (ruídos, vibrações, revisão por quilometragem, alertas no painel...)."
                      value={formData.descricao}
                      onChange={handleChange}
                      onBlur={() => handleBlur('descricao')}
                      aria-invalid={Boolean(errors.descricao)}
                      aria-describedby={errors.descricao ? 'erro-descricao' : undefined}
                      className={`${baseInputClasses} resize-y ${
                        errors.descricao ? 'border-red-400' : 'border-graphite-700'
                      }`}
                    />
                    {errors.descricao && (
                      <p
                        id="erro-descricao"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.descricao}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#9CA3AF]">
                      Simulação local — nenhum dado é transmitido externamente.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-accent-500 px-6 py-3 text-sm font-semibold text-graphite-950 transition-colors hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Simulando envio...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Solicitar orçamento
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
