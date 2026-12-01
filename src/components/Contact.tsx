"use client";

import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Loader2, Copy, Check, Mail } from "lucide-react";
import { Icon } from "@iconify/react";

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters" })
    .max(1000, { message: "Message must be less than 1000 characters" }),
});

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const contactEmail = "ranahammadismail@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    toast({
      title: "Email copied",
      description: "Address copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_42m4lca";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_5rfqb7d";
  const userId = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "jKYS-Zm28fRW5zF8Q";

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          to_name: "Hammad",
          message: values.message,
          reply_to: values.email,
        },
        userId
      );
      toast({
        title: "Message sent",
        description: "Thank you for reaching out. I will get back to you soon.",
      });
      form.reset();
    } catch (error: any) {
      console.error("Failed to send email:", error?.text || error);
      toast({
        title: "Failed to send",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className={`surface-panel p-6 sm:p-10 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <span className="block text-[12px] font-mono text-muted-foreground mb-2">
                  06 / Contact
                </span>
                <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground mb-3">
                  Let&apos;s work together
                </h2>
                <p className="text-[14px] sm:text-[15px] text-muted-foreground leading-[1.6]">
                  Available for full-stack roles, AI system architecture, and select product builds.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleCopyEmail}
                  className="w-full h-11 px-4 rounded-[8px] surface-raised text-foreground text-[13px] font-mono flex items-center justify-between gap-2 hover:border-foreground/20 active:scale-[0.98] transition-[border-color,transform] duration-150"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" strokeWidth={1.5} />
                    <span className="truncate">{contactEmail}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-muted-foreground flex-shrink-0">
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com/HammadIsmail"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-10 px-4 rounded-[8px] surface-raised text-foreground text-[13px] font-medium hover:border-foreground/20 transition-colors duration-150 inline-flex items-center justify-center gap-2"
                  >
                    <Icon icon="lucide:github" className="w-4 h-4 text-muted-foreground" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/muhammad-hammad-uet/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-10 px-4 rounded-[8px] surface-raised text-foreground text-[13px] font-medium hover:border-foreground/20 transition-colors duration-150 inline-flex items-center justify-center gap-2"
                  >
                    <Icon icon="lucide:linkedin" className="w-4 h-4 text-muted-foreground" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Form {...form}>
                <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            placeholder="Name"
                            {...field}
                            disabled={form.formState.isSubmitting}
                            className="h-11 rounded-[8px] px-3.5 text-[14px] bg-background border border-foreground/[0.12] focus-visible:ring-1 focus-visible:ring-ring"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Email"
                            {...field}
                            disabled={form.formState.isSubmitting}
                            className="h-11 rounded-[8px] px-3.5 text-[14px] bg-background border border-foreground/[0.12] focus-visible:ring-1 focus-visible:ring-ring"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Message"
                            {...field}
                            disabled={form.formState.isSubmitting}
                            className="min-h-[132px] rounded-[8px] p-3.5 resize-none text-[14px] bg-background border border-foreground/[0.12] focus-visible:ring-1 focus-visible:ring-ring"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    className="w-full h-11 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150 flex items-center justify-center gap-2"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending</span>
                      </>
                    ) : (
                      "Send message"
                    )}
                  </button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
